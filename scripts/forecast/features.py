"""
Shared data loading and features for training, backtesting and prediction.

Every feature for day t uses prices up to and including day t only (backward shifts, backward rolling
windows and forward fill). Missing market days are filled forward for features, but a filled day is
never a training target or a scored day.
"""

import ast
import os

import numpy as np
import pandas as pd

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
DAMBULLA_CSV = os.path.join(ROOT, "data", "history", "dambulla.csv")
SCRAPER_PY = os.path.join(ROOT, "scripts", "scraper.py")

HORIZONS = [1, 2, 3, 7, 30]
RETURN_LAGS = [1, 2, 3, 5, 7, 14, 30]
MEAN_WINDOWS = [7, 14, 30, 60]
# Log-price moves larger than this (about 5x) are treated as typing errors in targets
TARGET_CLIP = 1.6

FEATURES = (
    [f"ret_{k}" for k in RETURN_LAGS]
    + [f"dev_{m}" for m in MEAN_WINDOWS]
    + ["vol_14", "spread", "level", "gap", "dow", "doy_sin", "doy_cos", "mkt_ret_1", "mkt_ret_7", "product"]
)


def load_history(path=DAMBULLA_CSV):
    df = pd.read_csv(path, dtype={"product_id": int, "product_name": str, "date": str})
    df["date"] = pd.to_datetime(df["date"])
    df = df[(df["min_price"] > 0) & (df["max_price"] > 0)].copy()
    df["price"] = (df["min_price"] + df["max_price"]) / 2
    return df


def catalog_product_names():
    """Catalog id -> Dambulla product names in order of preference, read from scraper.py without importing it."""
    with open(SCRAPER_PY, encoding="utf-8") as f:
        tree = ast.parse(f.read())
    for node in tree.body:
        if isinstance(node, ast.Assign) and any(getattr(t, "id", None) == "DAMBULLA_PRODUCT_NAMES" for t in node.targets):
            return ast.literal_eval(node.value)
    raise RuntimeError("DAMBULLA_PRODUCT_NAMES not found in scraper.py")


def catalog_products(df, on_date=None):
    """Catalog id -> product_id, using the first preferred name that has a price on `on_date` (the scraper's rule)."""
    on_date = pd.Timestamp(on_date) if on_date is not None else df["date"].max()
    listed = df[df["date"] == on_date]
    ids_by_name = {n.strip().lower(): pid for n, pid in zip(df["product_name"], df["product_id"])}
    listed_names = {n.strip().lower() for n in listed["product_name"]}
    out = {}
    for veg_id, names in catalog_product_names().items():
        name = next((n.lower() for n in names if n.lower() in listed_names), None)
        # Not listed that day: fall back to the first name we have any history for
        name = name or next((n.lower() for n in names if n.lower() in ids_by_name), None)
        if name:
            out[veg_id] = int(ids_by_name[name])
    return out


def _wide(df, column, dates):
    return df.pivot_table(index="date", columns="product_id", values=column, aggfunc="mean").reindex(dates)


def feature_columns(panel):
    """Base features plus any date-level extras (columns named x_*, see exog.py)."""
    return FEATURES + sorted(c for c in panel.columns if c.startswith("x_"))


def build_panel(df, as_of=None, exog=None):
    """
    Returns a long frame with one row per product and observed market day: the features, the observed
    price and `target_{h}` = log(price[t+h] / price[t]) when day t+h has a real price (else NaN).
    `exog` is an optional frame indexed by date whose x_* columns are added as features; each value
    must only use information known on that date.
    """
    if as_of is not None:
        df = df[df["date"] <= pd.Timestamp(as_of)]
    dates = pd.date_range(df["date"].min(), df["date"].max(), freq="D")

    price = _wide(df, "price", dates)
    observed = price.notna()
    filled = price.ffill()
    log_p = np.log(filled)
    log_obs = np.log(price)

    feats = {}
    for k in RETURN_LAGS:
        feats[f"ret_{k}"] = log_p - log_p.shift(k)
    for m in MEAN_WINDOWS:
        feats[f"dev_{m}"] = log_p - np.log(filled.rolling(m, min_periods=max(3, m // 3)).mean())
    feats["vol_14"] = log_p.diff().rolling(14, min_periods=5).std()
    spread = (_wide(df, "max_price", dates) - _wide(df, "min_price", dates)) / price
    feats["spread"] = spread.ffill()
    feats["level"] = log_p

    # Days since the previous real price before day t
    day_num = pd.DataFrame(np.arange(len(dates))[:, None].repeat(price.shape[1], 1), index=dates, columns=price.columns)
    last_seen = day_num.where(observed).ffill().shift(1)
    feats["gap"] = day_num - last_seen

    # Same-day move across the whole market
    mkt_1 = feats["ret_1"].where(observed).mean(axis=1)
    mkt_7 = feats["ret_7"].where(observed).mean(axis=1)

    # Rows only for real market days; stack() keeps NaN cells, so pick the observed ones by index
    obs_long = observed.stack()
    rows = obs_long[obs_long].index
    long = pd.DataFrame({name: frame.stack().reindex(rows) for name, frame in feats.items()}, index=rows)
    long["price"] = price.stack().reindex(rows)
    for h in HORIZONS:
        target = (log_obs.shift(-h) - log_p).clip(-TARGET_CLIP, TARGET_CLIP)
        long[f"target_{h}"] = target.stack().reindex(rows)
    long.index.names = ["date", "product_id"]
    long = long.reset_index()

    long["mkt_ret_1"] = long["date"].map(mkt_1)
    long["mkt_ret_7"] = long["date"].map(mkt_7)
    long["dow"] = long["date"].dt.dayofweek
    doy = long["date"].dt.dayofyear
    long["doy_sin"] = np.sin(2 * np.pi * doy / 365.25)
    long["doy_cos"] = np.cos(2 * np.pi * doy / 365.25)
    long["product"] = long["product_id"].astype("category")
    if exog is not None:
        for col in exog.columns:
            long[col] = long["date"].map(exog[col])
    return long.sort_values(["date", "product_id"]).reset_index(drop=True)


def moving_average_7(panel):
    """Mean of the real prices over the last 7 calendar days, per row (a baseline)."""
    wide = panel.pivot(index="date", columns="product_id", values="price")
    wide = wide.reindex(pd.date_range(wide.index.min(), wide.index.max(), freq="D"))
    ma = wide.rolling(7, min_periods=1).mean().stack()
    ma.index.names = ["date", "product_id"]
    return panel.set_index(["date", "product_id"]).index.map(ma)
