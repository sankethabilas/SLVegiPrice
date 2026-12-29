"""
Monthly walk-forward test. For each month from June 2026, models are trained only on targets known before
the month starts, then scored on our 12 vegetables against "same as today" and the 7-day average.
Writes data/forecast/backtest.json, which predict.py uses for the release rules, range widening and the
typical error shown to users.

Run: python scripts/forecast/backtest.py
"""

import json
import logging
import os
import sys
from datetime import datetime, timezone

import numpy as np
import pandas as pd

import model
from features import HORIZONS, ROOT, build_panel, catalog_products, load_history, moving_average_7

logging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] %(message)s")
logger = logging.getLogger("forecast.backtest")

BACKTEST_JSON = os.path.join(ROOT, "data", "forecast", "backtest.json")
FIRST_TEST_MONTH = "2026-06-01"
# Range scale for live forecasts is fitted on the most recent months of out-of-sample errors
SCALE_MONTHS = 3
MOVE_THRESHOLD = 0.05


def ape(pred, actual):
    return np.abs(pred - actual) / actual * 100


def bootstrap_interval(rows, h, n=2000, seed=0):
    """
    95% interval for the mean improvement (naive APE - model APE). Resamples blocks of max(7, h) days,
    because forecasts made on nearby days overlap and their errors are not independent.
    """
    block = (rows["date"] - rows["date"].min()).dt.days // max(7, h)
    per_block = (rows["ape_naive"] - rows["ape_model"]).groupby(block).agg(["sum", "count"])
    rng = np.random.default_rng(seed)
    picks = rng.integers(0, len(per_block), size=(n, len(per_block)))
    sums, counts = per_block["sum"].to_numpy()[picks].sum(1), per_block["count"].to_numpy()[picks].sum(1)
    lo, hi = np.percentile(sums / counts, [2.5, 97.5])
    return round(float(lo), 2), round(float(hi), 2)


def run_backtest(df=None, exog=None):
    df = load_history() if df is None else df
    panel = build_panel(df, exog=exog)
    panel["ma7"] = moving_average_7(panel)
    veg_by_product = {pid: veg for veg, pid in catalog_products(df).items()}
    last_date = panel["date"].max()
    months = pd.date_range(FIRST_TEST_MONTH, last_date, freq="MS")

    results = []
    for h in HORIZONS:
        scored = []
        for start in months:
            end = start + pd.offsets.MonthBegin(1)
            train = panel[panel["date"] < start - pd.Timedelta(days=h)]
            test = panel[(panel["date"] >= start) & (panel["date"] < end)
                         & panel["product_id"].isin(veg_by_product) & panel[f"target_{h}"].notna()].copy()
            if test.empty:
                continue
            low, mid, high = model.predict(model.fit(train, h), test)
            # Widen with a scale fitted only on earlier months, as live forecasts would be
            earlier = pd.concat(scored) if scored else None
            scale = model.fit_scale(earlier["low"], earlier["mid"], earlier["high"], earlier["target"]) if earlier is not None and len(earlier) >= 200 else 1.0
            test = test.assign(h=h, month=start.strftime("%Y-%m"), low=low, mid=mid, high=high, target=test[f"target_{h}"], scale=scale)
            scored.append(test)
            logger.info("h=%d %s: %d rows", h, start.strftime("%Y-%m"), len(test))
        if scored:
            results.append(pd.concat(scored))

    rows = pd.concat(results)
    rows["vegetable_id"] = rows["product_id"].map(veg_by_product)
    rows["actual"] = rows["price"] * np.exp(rows["target"])
    rows["ape_model"] = ape(rows["price"] * np.exp(rows["mid"]), rows["actual"])
    rows["ape_naive"] = ape(rows["price"], rows["actual"])
    rows["ape_ma7"] = ape(rows["ma7"], rows["actual"])
    w_lo, w_hi = model.widen(rows["low"], rows["mid"], rows["high"], rows["scale"])
    rows["in_raw"] = (rows["target"] >= rows["low"]) & (rows["target"] <= rows["high"])
    rows["in_widened"] = (rows["target"] >= w_lo) & (rows["target"] <= w_hi)

    out = {"generated_at": datetime.now(timezone.utc).isoformat(timespec="seconds"),
           "data_through": last_date.strftime("%Y-%m-%d"), "horizons": {}}
    for h, g in rows.groupby("h"):
        moved = g[np.abs(np.exp(g["target"]) - 1) > MOVE_THRESHOLD]
        recent = g[g["month"].isin(sorted(g["month"].unique())[-SCALE_MONTHS:])]
        lo, hi = bootstrap_interval(g, h)
        out["horizons"][str(h)] = {
            "rows": int(len(g)),
            "months": sorted(g["month"].unique()),
            "mape_naive": round(float(g["ape_naive"].mean()), 2),
            "mape_ma7": round(float(g["ape_ma7"].mean()), 2),
            "mape_model": round(float(g["ape_model"].mean()), 2),
            "improvement": round(float((g["ape_naive"] - g["ape_model"]).mean()), 2),
            "improvement_ci95": [lo, hi],
            "direction_hit_rate": round(float((np.sign(moved["mid"]) == np.sign(moved["target"])).mean()), 3),
            "coverage_raw": round(float(g["in_raw"].mean()), 3),
            "coverage_widened": round(float(g["in_widened"].mean()), 3),
            "range_scale": model.fit_scale(recent["low"], recent["mid"], recent["high"], recent["target"]),
            "by_vegetable": {
                veg: {"mape_model": round(float(v["ape_model"].mean()), 1), "mape_naive": round(float(v["ape_naive"].mean()), 1)}
                for veg, v in g.groupby("vegetable_id")
            },
        }
    return out


def main():
    from predict import USE_CRAN, load_training_history
    out = run_backtest(load_training_history())
    out["uses_cran"] = USE_CRAN
    os.makedirs(os.path.dirname(BACKTEST_JSON), exist_ok=True)
    with open(BACKTEST_JSON, "w", encoding="utf-8") as f:
        json.dump(out, f, indent=2)
    for h, m in out["horizons"].items():
        logger.info("+%sd: naive %.1f%%  ma7 %.1f%%  model %.1f%%  gain %s  dir %.0f%%  cover %.0f%%",
                    h, m["mape_naive"], m["mape_ma7"], m["mape_model"], m["improvement_ci95"],
                    m["direction_hit_rate"] * 100, m["coverage_widened"] * 100)
    return 0


if __name__ == "__main__":
    sys.exit(main())
