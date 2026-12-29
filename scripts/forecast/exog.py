"""
Optional date-level features and extra history for Phase 4 experiments (see experiments.py).
Every x_* value for day t uses only what is known on day t: holidays are fixed in advance, and rainfall
sums end the day before.

Downloaded data is cached in data/external/ (not committed): Open-Meteo rainfall (CC BY 4.0) and the
CRAN vegetablesSriLanka package (GPL-3), whose raw data must stay out of this repository.
"""

import io
import os
import tarfile
import tempfile

import holidays
import numpy as np
import pandas as pd
import requests

from features import ROOT

EXTERNAL_DIR = os.path.join(ROOT, "data", "external")
RAIN_CSV = os.path.join(EXTERNAL_DIR, "rain.csv")
CRAN_CSV = os.path.join(EXTERNAL_DIR, "cran_dambulla_wholesale.csv")
CRAN_PACKAGE = "vegetablesSriLanka"

# Days before and after an event worth telling apart; further away counts as this many
EVENT_CAP = 45
EVENTS = {
    "avurudu": "Sinhala and Tamil New Year",
    "vesak": "Vesak Full Moon Poya Day",
    "christmas": "Christmas Day",
    "deepavali": "Diwali",
    "pongal": "Thai Pongal",
    "poya": "Full Moon Poya",
}

# Main growing areas: up-country vegetables, Uva potatoes and beans, Dambulla/Matale, Jaffna onions
RAIN_LOCATIONS = {
    "nuwaraeliya": (6.97, 80.77),
    "welimada": (6.90, 80.91),
    "dambulla": (7.86, 80.65),
    "jaffna": (9.66, 80.02),
}
RAIN_WINDOWS = [3, 7, 14, 30, 60]

# CRAN item -> Dambulla API product id (checked on the shared period: same prices)
CRAN_TO_PRODUCT = {
    "Beans": 4, "Big Onion (Imp)": 70, "Big Onion (Local)": 48, "Brinjal": 26, "Cabbage": 1, "Carrot": 6,
    "Green Chilli": 67, "Lime": 27, "Potato (Local)": 15, "Potato (Imp)": 20, "Pumpkin": 52,
    "Red Onion (Imp)": 31, "Red Onion (Local)": 69, "Snake gourd": 23, "Tomato": 11,
}


def holiday_features(start="2016-01-01", end="2028-12-31"):
    dates = pd.date_range(start, end, freq="D")
    cal = holidays.country_holidays("LK", years=range(dates[0].year, dates[-1].year + 1))
    out = pd.DataFrame(index=dates)
    out["x_holiday"] = [int(d in cal) for d in dates.date]
    # Public holidays in the next 3 days (markets and transport slow down around them)
    out["x_holidays_next3"] = sum(out["x_holiday"].shift(-k) for k in (1, 2, 3)).fillna(0)
    for key, name in EVENTS.items():
        days = pd.DatetimeIndex(sorted(pd.Timestamp(d) for d, n in cal.items() if name in n))
        nxt_pos = days.searchsorted(dates)
        nxt = np.where(nxt_pos < len(days), (days[np.minimum(nxt_pos, len(days) - 1)] - dates).days, EVENT_CAP)
        prv_pos = days.searchsorted(dates, side="right") - 1
        prv = np.where(prv_pos >= 0, (dates - days[np.maximum(prv_pos, 0)]).days, EVENT_CAP)
        out[f"x_to_{key}"] = np.minimum(nxt, EVENT_CAP)
        out[f"x_since_{key}"] = np.minimum(prv, EVENT_CAP)
    return out


def fetch_rain(start="2016-06-01", end=None):
    """Daily rainfall (mm) per location from the Open-Meteo archive, cached in data/external/rain.csv."""
    end = end or (pd.Timestamp.today().normalize() - pd.Timedelta(days=3)).strftime("%Y-%m-%d")
    if os.path.exists(RAIN_CSV):
        cached = pd.read_csv(RAIN_CSV, parse_dates=["date"], index_col="date")
        if cached.index.max() >= pd.Timestamp(end) - pd.Timedelta(days=7):
            return cached
    res = requests.get("https://archive-api.open-meteo.com/v1/archive", timeout=180, params={
        "latitude": ",".join(str(lat) for lat, _ in RAIN_LOCATIONS.values()),
        "longitude": ",".join(str(lon) for _, lon in RAIN_LOCATIONS.values()),
        "start_date": start, "end_date": end, "daily": "precipitation_sum", "timezone": "Asia/Colombo",
    })
    res.raise_for_status()
    rain = pd.DataFrame({
        name: pd.Series(loc["daily"]["precipitation_sum"], index=pd.to_datetime(loc["daily"]["time"]), dtype=float)
        for name, loc in zip(RAIN_LOCATIONS, res.json())
    })
    rain.index.name = "date"
    os.makedirs(EXTERNAL_DIR, exist_ok=True)
    rain.to_csv(RAIN_CSV)
    return rain


def rain_features(rain=None):
    rain = (fetch_rain() if rain is None else rain).asfreq("D")
    # Rain up to the day before: day t's own total is not known when its prices are set
    past = rain.shift(1)
    out = pd.DataFrame(index=rain.index)
    for name in rain.columns:
        for w in RAIN_WINDOWS:
            out[f"x_rain_{name}_{w}"] = past[name].rolling(w, min_periods=max(1, w // 2)).sum()
    return out


def fetch_cran():
    """Dambulla wholesale prices from the CRAN package, cached as CSV. Needs pyreadr."""
    if os.path.exists(CRAN_CSV):
        return pd.read_csv(CRAN_CSV, parse_dates=["date"])
    import pyreadr

    index = requests.get("https://cran.r-project.org/src/contrib/", timeout=60).text
    version = sorted({part.split('"')[0] for part in index.split(f'href="{CRAN_PACKAGE}_')[1:]})[-1]
    blob = requests.get(f"https://cran.r-project.org/src/contrib/{CRAN_PACKAGE}_{version}", timeout=180).content
    with tarfile.open(fileobj=io.BytesIO(blob)) as tar, tempfile.TemporaryDirectory() as tmp:
        member = next(m for m in tar.getmembers() if m.name.endswith(".rda"))
        path = os.path.join(tmp, "data.rda")
        with open(path, "wb") as f:
            f.write(tar.extractfile(member).read())
        raw = next(iter(pyreadr.read_r(path).values()))
    raw = raw[(raw["Market"] == "Dambulla") & (raw["Type"] == "Wholesale") & (raw["Price"] > 0)]
    out = pd.DataFrame({"item": raw["Item"].astype(str), "date": pd.to_datetime(raw["Date"]), "price": raw["Price"]})
    os.makedirs(EXTERNAL_DIR, exist_ok=True)
    out.to_csv(CRAN_CSV, index=False)
    return out


def with_cran_history(df, cran=None):
    """
    Adds CRAN prices for days before each product's first Dambulla API price. CRAN has one price per
    day, so min/max (and the spread feature) are left empty for those rows.
    """
    cran = fetch_cran() if cran is None else cran
    first = df.groupby("product_id")["date"].min()
    names = df.groupby("product_id")["product_name"].last()
    extra = []
    for item, pid in CRAN_TO_PRODUCT.items():
        if pid not in first.index:
            continue
        rows = cran[(cran["item"] == item) & (cran["date"] < first[pid])]
        extra.append(pd.DataFrame({"product_id": pid, "product_name": names[pid], "date": rows["date"].to_numpy(),
                                   "min_price": np.nan, "max_price": np.nan, "price": rows["price"].to_numpy()}))
    return pd.concat([df, *extra], ignore_index=True).sort_values(["product_id", "date"]).reset_index(drop=True)
