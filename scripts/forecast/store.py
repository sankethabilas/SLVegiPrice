"""
Keeps our own copy of daily market prices for the forecast model.

  data/history/dambulla.csv  every Dambulla DEC product, one row per product and market day
  data/history/harti.csv     GoviSaviya (HARTI) prices per market, kept for future market forecasts

The Dambulla API returns at most 1000 points per product, so we cannot rely on `range=all` for ever.
The first run (or a run after a long gap) downloads each product's full history. Later runs re-read the
last few market days, which adds new days and picks up corrections. Files are rewritten only when a row
changed, so repeated runs leave git clean.

Run: python scripts/forecast/store.py
"""

import csv
import logging
import os
import sys
from datetime import datetime, timedelta, timezone

import requests

logging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] %(message)s")
logger = logging.getLogger("forecast.store")

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
HISTORY_DIR = os.path.join(ROOT, "data", "history")
DAMBULLA_CSV = os.path.join(HISTORY_DIR, "dambulla.csv")
HARTI_CSV = os.path.join(HISTORY_DIR, "harti.csv")

DAMBULLA_API = "https://api.dambulladec.com/api/prices"
GOVISAVIYA_API = "https://govisaviya.lk/api/prices/market"
BROWSER_HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36"
}
# Same GoviSaviya market names as MARKETS in scripts/scraper.py
GOVISAVIYA_MARKETS = {
    "peliyagoda": "Peliyagoda", "kandy": "Kandy", "nuwaraeliya": "Nuwaraeliya", "meegoda": "Meegoda",
    "thambuttegama": "Thambuththegama", "bandarawela": "Bandarawela", "veyangoda": "Veyangoda",
    "keppetipola": "Keppetipola", "norochcholai": "Norochchole",
}
SL_TZ = timezone(timedelta(hours=5, minutes=30))
# Market days re-read on every run, to catch late corrections
RECENT_DAYS = 7

DAMBULLA_KEY = ["product_id", "date"]
DAMBULLA_FIELDS = ["product_id", "product_name", "date", "min_price", "max_price"]
HARTI_KEY = ["market_id", "item", "date"]
HARTI_FIELDS = ["market_id", "item", "date", "min_price", "max_price", "price"]


def read_csv(path, key_fields):
    if not os.path.exists(path):
        return {}
    with open(path, newline="", encoding="utf-8") as f:
        return {tuple(row[k] for k in key_fields): row for row in csv.DictReader(f)}


def read_text(path):
    if not os.path.exists(path):
        return None
    with open(path, encoding="utf-8") as f:
        return f.read()


def write_csv(path, fields, rows, key_fields):
    """Writes rows sorted by key (numeric ids sort as numbers). Returns True if the file changed."""
    def sort_key(r):
        return tuple(int(r[k]) if r[k].isdigit() else r[k] for k in key_fields)

    old = read_text(path)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    tmp = path + ".tmp"
    with open(tmp, "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=fields, lineterminator="\n")
        w.writeheader()
        w.writerows({k: r.get(k, "") for k in fields} for r in sorted(rows.values(), key=sort_key))
    if read_text(tmp) == old:
        os.remove(tmp)
        return False
    os.replace(tmp, path)
    return True


def num(value):
    """Prices as compact strings ('120', '82.5'); None for missing or non-positive prices."""
    try:
        v = float(value)
    except (TypeError, ValueError):
        return None
    if v <= 0:
        return None
    return str(int(v)) if v.is_integer() else str(round(v, 2))


def dambulla_row(product_id, product_name, day, p_min, p_max):
    lo, hi = num(p_min), num(p_max)
    if lo is None or hi is None:
        return None
    return {"product_id": str(product_id), "product_name": product_name.strip(), "date": day, "min_price": lo, "max_price": hi}


def fetch_by_date(day):
    rows, page = [], 1
    while True:
        res = requests.get(f"{DAMBULLA_API}/by-date/{day}", params={"page": page, "limit": 100}, timeout=20)
        res.raise_for_status()
        body = res.json()
        rows.extend(body["data"])
        if page >= body["pagination"]["totalPages"]:
            return rows
        page += 1


def fetch_full_history(product_id):
    res = requests.get(f"{DAMBULLA_API}/product/{product_id}/history", params={"range": "all", "maxPoints": 1000}, timeout=30)
    res.raise_for_status()
    body = res.json()
    rng = body.get("range", {})
    if rng.get("aggregated") or rng.get("bucketDays", 1) != 1:
        raise RuntimeError(f"Dambulla history for product {product_id} is grouped into buckets, not daily")
    return body["data"]


def update_dambulla(today):
    rows = read_csv(DAMBULLA_CSV, DAMBULLA_KEY)
    known_products = {r["product_id"] for r in rows.values()}
    last_date = max((r["date"] for r in rows.values()), default=None)
    full_backfill = last_date is None or last_date < (today - timedelta(days=RECENT_DAYS)).isoformat()

    # The last few calendar days, one request each: new market days plus corrections
    products = {}
    for i in range(RECENT_DAYS + 1):
        day = (today - timedelta(days=i)).isoformat()
        for item in fetch_by_date(day):
            if item["date"] != day:
                continue
            pid, name = item["product"]["id"], item["product"]["name"]
            products[str(pid)] = name
            row = dambulla_row(pid, name, day, item["min_price"], item["max_price"])
            if row:
                rows[(row["product_id"], day)] = row
    if not products:
        logger.warning("Dambulla DEC returned no prices for the last %d days", RECENT_DAYS)

    # Full history for every product on the first run or after a long gap, else only for new products
    to_backfill = products if full_backfill else {p: n for p, n in products.items() if p not in known_products}
    for pid, name in sorted(to_backfill.items()):
        for h in fetch_full_history(pid):
            row = dambulla_row(pid, name, h["date"], h["min_price"], h["max_price"])
            if row:
                rows.setdefault((row["product_id"], h["date"]), row)
    if to_backfill:
        logger.info("Downloaded full history for %d Dambulla products", len(to_backfill))

    changed = write_csv(DAMBULLA_CSV, DAMBULLA_FIELDS, rows, DAMBULLA_KEY)
    logger.info("dambulla.csv: %d rows, %s", len(rows), "updated" if changed else "unchanged")
    return changed


def update_harti():
    rows = read_csv(HARTI_CSV, HARTI_KEY)
    for market_id, name in GOVISAVIYA_MARKETS.items():
        try:
            res = requests.get(f"{GOVISAVIYA_API}/{name}", headers=BROWSER_HEADERS, timeout=20)
            res.raise_for_status()
            data = res.json()["data"]
        except Exception as err:
            logger.warning("GoviSaviya: could not fetch %s: %s", name, err)
            continue
        for crop in data.get("crops", []):
            item = crop["item"].strip()
            # The series has only the average price; keep min/max already stored for that day
            for day, price in crop.get("series", []):
                p = num(price)
                if p is None:
                    continue
                old = rows.get((market_id, item, day), {})
                rows[(market_id, item, day)] = {"market_id": market_id, "item": item, "date": day, "price": p,
                                                "min_price": old.get("min_price", ""), "max_price": old.get("max_price", "")}
            latest = crop.get("latest") or {}
            lo, hi, p = num(latest.get("min")), num(latest.get("max")), num(latest.get("price"))
            if latest.get("date") and lo and hi and p:
                rows[(market_id, item, latest["date"])] = {"market_id": market_id, "item": item, "date": latest["date"],
                                                           "min_price": lo, "max_price": hi, "price": p}
    changed = write_csv(HARTI_CSV, HARTI_FIELDS, rows, HARTI_KEY)
    logger.info("harti.csv: %d rows, %s", len(rows), "updated" if changed else "unchanged")
    return changed


def main():
    today = datetime.now(SL_TZ).date()
    ok = True
    for step in (lambda: update_dambulla(today), update_harti):
        try:
            step()
        except Exception as err:
            logger.error("History update failed: %s", err)
            ok = False
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
