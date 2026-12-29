"""
One LightGBM model per horizon and quantile. Targets are log(price[t+h] / price[t]); the 0.5 quantile
(absolute error) is the central forecast and 0.1 / 0.9 give the likely range before widening.
"""

import lightgbm as lgb
import numpy as np

from features import feature_columns

QUANTILES = {"low": 0.1, "mid": 0.5, "high": 0.9}
# Share of real prices the widened range should contain
TARGET_COVERAGE = 0.80
PARAMS = {
    "learning_rate": 0.03,
    "n_estimators": 400,
    "num_leaves": 31,
    "min_child_samples": 100,
    "feature_fraction": 0.8,
    "bagging_fraction": 0.8,
    "bagging_freq": 1,
    "seed": 7,
    "deterministic": True,
    "force_row_wise": True,
    "verbose": -1,
}


def fit(train, h):
    """Fits the three quantile models for horizon h on rows with a known target."""
    rows = train[train[f"target_{h}"].notna()]
    cols = feature_columns(rows)
    return {
        name: lgb.LGBMRegressor(objective="quantile", alpha=alpha, **PARAMS).fit(rows[cols], rows[f"target_{h}"])
        for name, alpha in QUANTILES.items()
    }


def predict(models, rows):
    """Returns (low, mid, high) log-returns, sorted so low <= mid <= high."""
    cols = models["mid"].feature_name_
    preds = np.column_stack([models[name].predict(rows[cols]) for name in ("low", "mid", "high")])
    preds.sort(axis=1)
    return preds[:, 0], preds[:, 1], preds[:, 2]


def widen(low, mid, high, scale):
    return mid - scale * (mid - low), mid + scale * (high - mid)


def fit_scale(low, mid, high, actual, coverage=TARGET_COVERAGE):
    """Smallest range scale (0.5 to 4) whose widened range contains `coverage` of the actual log-returns."""
    for scale in np.arange(0.5, 4.001, 0.05):
        lo, hi = widen(low, mid, high, scale)
        if np.mean((actual >= lo) & (actual <= hi)) >= coverage:
            return round(float(scale), 2)
    return 4.0
