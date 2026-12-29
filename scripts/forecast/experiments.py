"""
Phase 4: tests one change at a time against the same monthly backtest, and keeps a record in
data/forecast/experiments.json. A change is worth keeping only if it lowers the average error.

Run: python scripts/forecast/experiments.py baseline holidays rain cran [holidays+rain ...]
"""

import json
import logging
import os
import sys
import time
from datetime import datetime, timezone

import pandas as pd

import exog
from backtest import run_backtest
from features import ROOT, load_history

logging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] %(message)s")
logging.getLogger("forecast.backtest").setLevel(logging.WARNING)
logger = logging.getLogger("forecast.experiments")

EXPERIMENTS_JSON = os.path.join(ROOT, "data", "forecast", "experiments.json")


def variant_inputs(name):
    """'holidays+rain+cran' -> (history, exogenous features) for that combination."""
    parts = set(name.split("+")) - {"baseline"}
    unknown = parts - {"holidays", "rain", "cran"}
    if unknown:
        raise SystemExit(f"Unknown experiment part(s): {', '.join(sorted(unknown))}")
    df = load_history()
    if "cran" in parts:
        df = exog.with_cran_history(df)
    frames = []
    if "holidays" in parts:
        frames.append(exog.holiday_features())
    if "rain" in parts:
        frames.append(exog.rain_features())
    return df, (pd.concat(frames, axis=1) if frames else None)


def summarise(bt):
    out = {}
    for h, m in bt["horizons"].items():
        out[h] = {k: m[k] for k in ("mape_naive", "mape_model", "improvement", "improvement_ci95", "direction_hit_rate", "coverage_widened")}
    out["mean_mape"] = round(sum(m["mape_model"] for m in bt["horizons"].values()) / len(bt["horizons"]), 3)
    return out


def main(names):
    record = {}
    if os.path.exists(EXPERIMENTS_JSON):
        with open(EXPERIMENTS_JSON, encoding="utf-8") as f:
            record = json.load(f)
    for name in names:
        started = time.time()
        df, ex = variant_inputs(name)
        result = summarise(run_backtest(df, exog=ex))
        result["seconds"] = round(time.time() - started)
        result["run_at"] = datetime.now(timezone.utc).isoformat(timespec="seconds")
        record[name] = result
        logger.info("%-22s mean %.2f%% | %s", name, result["mean_mape"],
                    "  ".join(f"+{h}d {result[h]['mape_model']:.2f}" for h in ("1", "2", "3", "7", "30")))
        os.makedirs(os.path.dirname(EXPERIMENTS_JSON), exist_ok=True)
        with open(EXPERIMENTS_JSON, "w", encoding="utf-8") as f:
            json.dump(record, f, indent=2)
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:] or ["baseline"]))
