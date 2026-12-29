"""
Trains on all saved Dambulla history and writes public/data/forecasts.json for the web, mobile and bot.

Day +0 is the latest published Dambulla price date, not the clock. Release rules:
  - +1 to +7 days are shown only if the backtest error beats "same as today".
  - +30 days shows a single price only if its improvement interval is above zero and at least 75% of
    real prices fell in its range; otherwise it is a range only.
  - A horizon is hidden if its live error over the last 30 scored days is worse than "same as today".
Every forecast is also logged to data/forecast/log.csv and scored once the real price arrives.

Run: python scripts/forecast/predict.py   (skips work when the history has not changed)
"""

import csv
import hashlib
import json
import logging
import os
import sys
from datetime import datetime, timedelta, timezone

import numpy as np
import pandas as pd

import model
from backtest import BACKTEST_JSON, run_backtest
from features import DAMBULLA_CSV, HORIZONS, ROOT, build_panel, catalog_products, load_history

logging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] %(message)s")
logger = logging.getLogger("forecast.predict")

FORECASTS_JSON = os.path.join(ROOT, "public", "data", "forecasts.json")
LOG_CSV = os.path.join(ROOT, "data", "forecast", "log.csv")
LOG_FIELDS = ["base_date", "vegetable_id", "product_id", "h", "target_date", "base_price", "price", "low", "high", "actual"]
BACKTEST_MAX_AGE = timedelta(days=7)
LONG_HORIZON = 30
MIN_LONG_COVERAGE = 0.75
LIVE_WINDOW_DAYS = 30
LIVE_MIN_DAYS = 10
# Phase 4: adding 2016-2025 Dambulla prices from the CRAN vegetablesSriLanka package (GPL-3) lowered the
# backtest error at every horizon (data/forecast/experiments.json). Off until its maintainer agrees to
# forecasts built from it being published; set FORECAST_USE_CRAN=1 to turn it on (needs pyreadr).
USE_CRAN = os.environ.get("FORECAST_USE_CRAN") == "1"


def load_training_history():
    df = load_history()
    if USE_CRAN:
        import exog
        df = exog.with_cran_history(df)
    return df


def read_json(path):
    with open(path, encoding="utf-8") as f:
        return json.load(f)


def load_backtest(df):
    """Reuses backtest.json for a week, then re-runs it on the latest history."""
    if os.path.exists(BACKTEST_JSON):
        bt = read_json(BACKTEST_JSON)
        fresh = datetime.now(timezone.utc) - datetime.fromisoformat(bt["generated_at"]) < BACKTEST_MAX_AGE
        if fresh and bt.get("uses_cran", False) == USE_CRAN:
            return bt
    logger.info("Backtest is missing or older than %s, re-running it", BACKTEST_MAX_AGE)
    bt = run_backtest(df)
    bt["uses_cran"] = USE_CRAN
    os.makedirs(os.path.dirname(BACKTEST_JSON), exist_ok=True)
    with open(BACKTEST_JSON, "w", encoding="utf-8") as f:
        json.dump(bt, f, indent=2)
    return bt


def read_log():
    if not os.path.exists(LOG_CSV):
        return {}
    with open(LOG_CSV, newline="", encoding="utf-8") as f:
        return {(r["base_date"], r["vegetable_id"], r["h"]): r for r in csv.DictReader(f)}


def write_log(rows):
    os.makedirs(os.path.dirname(LOG_CSV), exist_ok=True)
    with open(LOG_CSV, "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=LOG_FIELDS, lineterminator="\n")
        w.writeheader()
        w.writerows(sorted(rows.values(), key=lambda r: (r["base_date"], r["vegetable_id"], int(r["h"]))))


def score_log(rows, df):
    """Fills in the real price for logged forecasts whose date has passed ('NA' if the market had no price)."""
    last_date = df["date"].max().strftime("%Y-%m-%d")
    prices = {(str(pid), d.strftime("%Y-%m-%d")): p for pid, d, p in zip(df["product_id"], df["date"], df["price"])}
    for r in rows.values():
        if r["actual"] == "" and r["target_date"] <= last_date:
            actual = prices.get((r["product_id"], r["target_date"]))
            r["actual"] = str(round(actual)) if actual is not None else "NA"


def live_is_worse(rows, h):
    """True if, over the last 30 scored base dates, the model's error is worse than 'same as today'."""
    scored = [r for r in rows.values() if r["h"] == str(h) and r["actual"] not in ("", "NA")]
    days = sorted({r["base_date"] for r in scored})[-LIVE_WINDOW_DAYS:]
    if len(days) < LIVE_MIN_DAYS:
        return False
    recent = [r for r in scored if r["base_date"] in days]
    actual = np.array([float(r["actual"]) for r in recent])
    model_err = np.mean(np.abs(np.array([float(r["price"]) for r in recent]) - actual) / actual)
    naive_err = np.mean(np.abs(np.array([float(r["base_price"]) for r in recent]) - actual) / actual)
    return model_err > naive_err


def target_date(base_date, h):
    """Calendar date h days after the base price date, as YYYY-MM-DD."""
    return (pd.Timestamp(base_date) + pd.Timedelta(days=h)).strftime("%Y-%m-%d")


def input_hash():
    digest = hashlib.sha256(b"cran" if USE_CRAN else b"")
    for path in (DAMBULLA_CSV, os.path.abspath(__file__)):
        with open(path, "rb") as f:
            digest.update(f.read())
    return digest.hexdigest()[:16]


def main():
    in_hash = input_hash()
    if os.path.exists(FORECASTS_JSON) and read_json(FORECASTS_JSON).get("input_hash") == in_hash:
        logger.info("History unchanged since the last forecast, nothing to do")
        return 0

    df = load_training_history()
    products = catalog_products(df)
    ours = df[df["product_id"].isin(products.values())]
    base_date = ours["date"].max()
    bt = load_backtest(df)
    log_rows = read_log()
    score_log(log_rows, df)

    panel = build_panel(df)
    today_rows = panel[(panel["date"] == base_date) & panel["product_id"].isin(products.values())]
    veg_by_product = {pid: veg for veg, pid in products.items()}
    items = {veg_by_product[pid]: {"base_price": int(round(p)), "forecasts": []}
             for pid, p in zip(today_rows["product_id"], today_rows["price"])}

    for h in HORIZONS:
        stats = bt["horizons"].get(str(h))
        if not stats:
            logger.info("+%dd hidden: no backtest results", h)
            continue
        range_only = False
        if h == LONG_HORIZON:
            range_only = not (stats["improvement_ci95"][0] > 0 and stats["coverage_widened"] >= MIN_LONG_COVERAGE)
        elif stats["mape_model"] >= stats["mape_naive"]:
            logger.info("+%dd hidden: backtest error %.1f%% is not below 'same as today' %.1f%%", h, stats["mape_model"], stats["mape_naive"])
            continue
        if live_is_worse(log_rows, h):
            logger.info("+%dd hidden: live error over the last %d scored days is worse than 'same as today'", h, LIVE_WINDOW_DAYS)
            continue

        low, mid, high = model.predict(model.fit(panel, h), today_rows)
        low, high = model.widen(low, mid, high, stats["range_scale"])
        day = target_date(base_date, h)
        for pid, base, lo, md, hi in zip(today_rows["product_id"], today_rows["price"], low, mid, high):
            veg = veg_by_product[pid]
            point = {
                "h": h,
                "date": day,
                "price": int(round(base * np.exp(md))),
                "low": int(round(base * np.exp(lo))),
                "high": int(round(base * np.exp(hi))),
                "typical_error_pct": int(round(stats["by_vegetable"].get(veg, stats)["mape_model"])),
            }
            if range_only:
                point["range_only"] = True
            items[veg]["forecasts"].append(point)
            log_rows[(base_date.strftime("%Y-%m-%d"), veg, str(h))] = {
                "base_date": base_date.strftime("%Y-%m-%d"), "vegetable_id": veg, "product_id": str(pid), "h": str(h),
                "target_date": day, "base_price": str(int(round(base))), "price": str(point["price"]),
                "low": str(point["low"]), "high": str(point["high"]), "actual": "",
            }

    out = {
        "base_date": base_date.strftime("%Y-%m-%d"),
        "market_id": "dambulla",
        "generated_at": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "input_hash": in_hash,
        "items": items,
    }
    with open(FORECASTS_JSON, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=2)
    write_log(log_rows)
    logger.info("Wrote forecasts for %d vegetables from %s", len(items), out["base_date"])
    return 0


if __name__ == "__main__":
    sys.exit(main())
