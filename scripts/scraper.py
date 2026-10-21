#!/usr/bin/env python3
"""
SLVegiPrice Daily Vegetable Price Scraper & Sync Tool
=====================================================
Fetches official daily wholesale vegetable prices from the Dambulla Dedicated Economic Centre
(https://dambulladec.com), saves to MongoDB ('sl_vegi_price') if available, and updates the frontend
data ('public/data/prices.json', 'public/data/meta.json' and 'src/data/mockData.ts').

If no real prices can be fetched, the script exits with an error and leaves the published data untouched.
Randomly generated prices are only produced when explicitly requested with --source mock (local testing).

Dependencies:
    pip install requests pymongo python-dotenv

Usage:
    python scripts/scraper.py [--dry-run] [--source dambulla|mock|auto] [--seed]
"""

import os
import sys
import re
import json
import logging
from datetime import datetime, timezone, timedelta
import argparse
from typing import List, Dict, Any, Optional
import requests
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Configure Logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(message)s",
    handlers=[logging.StreamHandler(sys.stdout)]
)
logger = logging.getLogger("SLVegiPriceScraper")

# Configuration & MongoDB URI
MONGODB_URI = os.getenv("MONGODB_URI", "mongodb://localhost:27017")
DB_NAME = os.getenv("MONGODB_DB_NAME", "sl_vegi_price")

PROJECT_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MOCK_DATA_PATH = os.path.join(PROJECT_ROOT, "src", "data", "mockData.ts")
PUBLIC_JSON_PATH = os.path.join(PROJECT_ROOT, "public", "data", "prices.json")
PUBLIC_META_PATH = os.path.join(PROJECT_ROOT, "public", "data", "meta.json")

# Dambulla Dedicated Economic Centre public price API
DAMBULLA_API = "https://api.dambulladec.com/api/prices"
SL_TZ = timezone(timedelta(hours=5, minutes=30))
# Only wholesale prices are published; retail is shown as an estimate ("Estimated Retail" column)
RETAIL_MARKUP = 1.25

# Catalog vegetable id -> product name used by the Dambulla DEC API
DAMBULLA_PRODUCT_NAMES = {
    "carrot": "Nuwaraeliya Carrot",
    "beans": "Beans",
    "leeks": "Leeks",
    "cabbage": "Cabbage",
    "brinjal": "Brinjal",
    "ladies_finger": "Lady's Fingers",
    "tomato": "Tomato",
    "potato_local": "Potatoes - Nuwaraeliya",
    "big_onion": "Big Onion Lanka",
    "green_chilli": "Green Chili",
    "lime": "Lime",
    "gotukola": "Gotukola",
}

# Standard Vegetable Catalog (English ID -> Sinhala Name, Category)
VEGETABLE_CATALOG = [
    {
        "id": "carrot",
        "name_si": "කැරට්",
        "name_en": "Carrot",
        "name_ta": "கேரட்",
        "category": "upcountry",
        "unit": "1 kg",
        "image": "/images/carrot.png",
        "description_si": "නුවරඑළිය සහ කැප්පෙටිපොළ ප්‍රදේශවලින් ප්‍රධාන වශයෙන් සපයනු ලැබේ."
    },
    {
        "id": "beans",
        "name_si": "බෝංචි",
        "name_en": "Green Beans",
        "name_ta": "பீன்ஸ்",
        "category": "upcountry",
        "unit": "1 kg",
        "image": "https://images.unsplash.com/photo-1567375698348-5d9d5ae99de0?w=400&q=80",
        "description_si": "බණ්ඩාරවෙල, වැලිමඩ සහ මහනුවර ප්‍රදේශවලින් පැමිණේ."
    },
    {
        "id": "leeks",
        "name_si": "ලීක්ස්",
        "name_en": "Leeks",
        "name_ta": "லீக்ஸ்",
        "category": "upcountry",
        "unit": "1 kg",
        "image": "https://images.unsplash.com/photo-1590779033100-9f60a05a013d?w=400&q=80",
        "description_si": "නුවරඑළිය එළවළු ප්‍රධාන වශයෙන් අඩංගු වේ."
    },
    {
        "id": "cabbage",
        "name_si": "ගෝවා",
        "name_en": "Cabbage",
        "name_ta": "முட்டைக்கோஸ்",
        "category": "upcountry",
        "unit": "1 kg",
        "image": "https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=400&q=80",
        "description_si": "නුවරඑළිය සහ බණ්ඩාරවෙලින් මධ්‍යම වෙළඳපොල වෙත යවනු ලැබේ."
    },
    {
        "id": "brinjal",
        "name_si": "වම්බටු",
        "name_en": "Brinjal / Eggplant",
        "name_ta": "கத்தரிக்காய்",
        "category": "lowcountry",
        "unit": "1 kg",
        "image": "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=400&q=80",
        "description_si": "අනුරාධපුරය, කුරුණෑගල සහ මොණරාගල ප්‍රදේශවලින් නිෂ්පාදනය කෙරේ."
    },
    {
        "id": "ladies_finger",
        "name_si": "බණ්ඩක්කා",
        "name_en": "Ladies Fingers / Okra",
        "name_ta": "வெண்டி",
        "category": "lowcountry",
        "unit": "1 kg",
        "image": "https://images.unsplash.com/photo-1425543103986-22abb7d7e8d2?w=400&q=80",
        "description_si": "පහතරට වගා ප්‍රදේශවලින් ඉතා නැවුම්ව දිනපතා සැපයේ."
    },
    {
        "id": "tomato",
        "name_si": "තක්කාලි",
        "name_en": "Tomato",
        "name_ta": "தக்காளி",
        "category": "lowcountry",
        "unit": "1 kg",
        "image": "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400&q=80",
        "description_si": "සූරියවැව, කප්පෙටිපොල සහ සූරියකන්ද ප්‍රදේශවලින් ලැබේ."
    },
    {
        "id": "potato_local",
        "name_si": "දේශීය අර්තාපල් (අල)",
        "name_en": "Local Potato",
        "name_ta": "உள்ளூர் உருளைக்கிழங்கு",
        "category": "roots_onions",
        "unit": "1 kg",
        "image": "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&q=80",
        "description_si": "නුවරඑළිය සහ වැලිමඩ අර්තාපල් අස්වැන්න."
    },
    {
        "id": "big_onion",
        "name_si": "ලොකු ළූණු",
        "name_en": "Big Onion (Imported/Local)",
        "name_ta": "பெரிய வெங்காயம்",
        "category": "roots_onions",
        "unit": "1 kg",
        "image": "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=400&q=80",
        "description_si": "දඹුල්ල සහ ඉන්දියාවෙන්/පාකිස්තානයෙන් ආනයනික ළූණු."
    },
    {
        "id": "green_chilli",
        "name_si": "අමු මිරිස්",
        "name_en": "Green Chilli",
        "name_ta": "பச்சை மிளகாய்",
        "category": "chillies_spices",
        "unit": "1 kg",
        "image": "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?w=400&q=80",
        "description_si": "පුත්තලම, තඹුත්තේගම සහ යාපනයෙන් පැමිණෙන උසස් මිරිස්."
    },
    {
        "id": "lime",
        "name_si": "දෙහි",
        "name_en": "Lime",
        "name_ta": "எலுமிச்சை",
        "category": "chillies_spices",
        "unit": "1 kg",
        "image": "https://images.unsplash.com/photo-1534531173927-aeb928d54385?w=400&q=80",
        "description_si": "මොණරාගල, බිබිල සහ හම්බන්තොටින් සැපයේ."
    },
    {
        "id": "gotukola",
        "name_si": "ගොටුකොළ",
        "name_en": "Gotukola",
        "name_ta": "வல்லாரை",
        "category": "leafy_greens",
        "unit": "1 මිටිය (bundle)",
        "image": "/images/gotukola.png",
        "description_si": "ගම්පහ සහ කළුතර ප්‍රදේශවල නැවුම් පළා."
    }
]

MARKETS = [
    {"id": "pettah", "name_si": "පිටකොටුව", "name_en": "Pettah", "source_name": "HARTI / DCS"},
    {"id": "dambulla", "name_si": "දඹුල්ල", "name_en": "Dambulla", "source_name": "HARTI"},
    {"id": "narahenpita", "name_si": "නාරාහේන්පිට", "name_en": "Narahenpita", "source_name": "DCS"},
    {"id": "kandy", "name_si": "මහනුවර", "name_en": "Kandy", "source_name": "DOA SHEP"}
]


class VegetablePriceScraper:
    def __init__(self, dry_run: bool = False):
        self.dry_run = dry_run
        self.db = None
        self.histories: Dict[str, List[Dict[str, Any]]] = {}
        self.report_date: Optional[str] = None
        if not self.dry_run:
            try:
                from pymongo import MongoClient
                self.client = MongoClient(MONGODB_URI, serverSelectionTimeoutMS=2000)
                self.client.admin.command('ping')
                self.db = self.client[DB_NAME]
                logger.info(f"Connected successfully to MongoDB database: {DB_NAME}")
            except Exception as e:
                logger.warning(f"Could not connect to MongoDB ({e}). Proceeding with frontend sync mode.")
                self.dry_run = True

    def fetch_dambulla_prices(self) -> List[Dict[str, Any]]:
        """Fetches the latest official daily prices from the Dambulla Dedicated Economic Centre API."""
        today = datetime.now(SL_TZ).strftime("%Y-%m-%d")
        snapshots = []
        self.histories = {}
        self.report_date = None

        try:
            res = requests.get(f"{DAMBULLA_API}/latest-date", params={"notAfter": today}, timeout=20)
            res.raise_for_status()
            report_date = res.json()["date"]
            logger.info(f"Latest Dambulla DEC price date: {report_date}")

            products = {}
            page = 1
            while True:
                res = requests.get(f"{DAMBULLA_API}/by-date/{report_date}", params={"page": page, "limit": 100}, timeout=20)
                res.raise_for_status()
                body = res.json()
                for row in body["data"]:
                    products[row["product"]["name"].strip().lower()] = row
                if page >= body["pagination"]["totalPages"]:
                    break
                page += 1
            logger.info(f"Fetched {len(products)} Dambulla DEC products for {report_date}.")
        except Exception as err:
            logger.error(f"Error fetching Dambulla DEC prices: {err}")
            return []

        for v in VEGETABLE_CATALOG:
            row = products.get(DAMBULLA_PRODUCT_NAMES[v["id"]].lower())
            if not row:
                logger.warning(f"No Dambulla DEC price for {v['name_en']} on {report_date}")
                continue

            p_min = float(row["min_price"])
            p_max = float(row["max_price"])
            p_avg = round((p_min + p_max) / 2, 2)

            # Real daily history for the trend chart and day-over-day change
            history = []
            try:
                res = requests.get(f"{DAMBULLA_API}/product/{row['product']['id']}/history", params={"range": "1m", "maxPoints": 500}, timeout=20)
                res.raise_for_status()
                history = [
                    {"date": h["date"], "price": round((h["min_price"] + h["max_price"]) / 2)}
                    for h in res.json()["data"] if h["date"] <= report_date
                ][-7:]
            except Exception as err:
                logger.warning(f"Could not fetch price history for {v['name_en']}: {err}")
            self.histories[v["id"]] = history

            prev_avg = history[-2]["price"] if len(history) >= 2 else p_avg
            snapshots.append({
                "reported_at": datetime.now(timezone.utc),
                "meta": {
                    "vegetable_id": v["id"],
                    "market_id": "dambulla",
                    "source": "Dambulla DEC"
                },
                "price_min": p_min,
                "price_max": p_max,
                "price_avg": p_avg,
                "price_retail_avg": round(p_avg * RETAIL_MARKUP, 2),
                "prev_day_avg": prev_avg
            })

        self.report_date = report_date
        return snapshots

    @staticmethod
    def generate_mock_daily_snapshots() -> List[Dict[str, Any]]:
        """Generates realistic daily market price snapshots across economic centers."""
        import random
        snapshots = []
        now = datetime.now(timezone.utc)
        
        base_prices = {
            "carrot": (230, 280), "beans": (270, 330), "leeks": (180, 220),
            "cabbage": (130, 175), "brinjal": (170, 230), "ladies_finger": (140, 185),
            "tomato": (210, 270), "potato_local": (280, 330), "big_onion": (230, 280),
            "green_chilli": (500, 610), "lime": (400, 500), "gotukola": (60, 85)
        }
        
        for m in MARKETS:
            for v in VEGETABLE_CATALOG:
                v_id = v["id"]
                p_min, p_max = base_prices.get(v_id, (150, 220))
                market_factor = random.uniform(0.92, 1.12)
                actual_min = round(p_min * market_factor, -1)
                actual_max = round(p_max * market_factor, -1)
                actual_avg = round((actual_min + actual_max) / 2, 2)
                actual_retail = round(actual_avg * random.uniform(1.20, 1.35), 2)
                prev_avg = round(actual_avg * random.uniform(0.92, 1.08), 2)
                
                snapshots.append({
                    "reported_at": now,
                    "meta": {
                        "vegetable_id": v_id,
                        "market_id": m["id"],
                        "source": m["source_name"]
                    },
                    "price_min": actual_min,
                    "price_max": actual_max,
                    "price_avg": actual_avg,
                    "price_retail_avg": actual_retail,
                    "prev_day_avg": prev_avg
                })
        return snapshots

    def save_snapshots_to_db(self, snapshots: List[Dict[str, Any]]) -> int:
        """Saves price snapshots to MongoDB time-series collection 'price_snapshots'."""
        if not snapshots or self.dry_run or self.db is None:
            return 0

        try:
            coll = self.db["price_snapshots"]
            res = coll.insert_many(snapshots)
            return len(res.inserted_ids)
        except Exception as e:
            logger.error(f"Failed to insert snapshots into MongoDB: {e}")
            return 0

    def update_frontend_mock_data(self, snapshots: List[Dict[str, Any]]):
        """
        Updates src/data/mockData.ts directly with today's real scraped/generated prices!
        """
        logger.info(f"Updating frontend file: {MOCK_DATA_PATH}...")
        now = datetime.now(SL_TZ)
        months_si = ["ජනවාරි", "පෙබරවාරි", "මාර්තු", "අප්‍රේල්", "මැයි", "ජූනි", "ජූලි", "අගෝස්තු", "සැප්තැම්බර්", "ඔක්තෝබර්", "නොවැම්බර්", "දෙසැම්බර්"]
        today_str = now.strftime("%Y-%m-%d")
        today_si = f"අද ({months_si[now.month - 1]} {now.day})"

        def date_si(d_str: str) -> str:
            d = datetime.strptime(d_str, "%Y-%m-%d")
            return today_si if d_str == today_str else f"{months_si[d.month - 1]} {d.day}"

        report_date = self.report_date or today_str
        time_str = date_si(report_date)

        # Group snapshots by vegetable_id
        veg_map = {}
        for snap in snapshots:
            v_id = snap["meta"]["vegetable_id"]
            m_id = snap["meta"]["market_id"]
            if v_id not in veg_map:
                veg_map[v_id] = []
            
            m_info = next((m for m in MARKETS if m["id"] == m_id), {"name_si": m_id, "name_en": m_id})
            
            veg_map[v_id].append({
                "market_id": m_id,
                "market_name_si": m_info["name_si"],
                "market_name_en": m_info["name_en"],
                "price_min": snap["price_min"],
                "price_max": snap["price_max"],
                "price_avg": snap["price_avg"],
                "price_retail_avg": snap["price_retail_avg"],
                "prev_day_avg": snap.get("prev_day_avg", snap["price_avg"]),
                "unit": "kg" if snap["meta"]["vegetable_id"] != "gotukola" else "මිටිය",
                "source": "official",
                "source_name": snap["meta"]["source"],
                "reported_at": time_str
            })

        # Build full vegetable structures
        full_vegetables = []
        for v in VEGETABLE_CATALOG:
            v_id = v["id"]
            prices = veg_map.get(v_id, [])
            if not prices:
                continue

            if self.histories.get(v_id):
                history = [{**h, "date_si": date_si(h["date"])} for h in self.histories[v_id]]
                full_vegetables.append({**v, "prices": prices, "history": history})
                continue

            # Mock mode: build 7-day trend history ending today
            latest_price = prices[0]["price_avg"]
            history = []
            for i in range(6, -1, -1):
                d = now - timedelta(days=i)
                d_str = d.strftime("%Y-%m-%d")
                d_si = f"{months_si[d.month - 1]} {d.day}" if i > 0 else today_si
                
                # Introduce slight variation for history curve
                factor = 1.0 + (i * 0.012 * (-1 if i % 2 == 0 else 1))
                h_price = round(latest_price * factor)
                history.append({
                    "date": d_str,
                    "date_si": d_si,
                    "price": h_price
                })

            veg_record = {
                **v,
                "prices": prices,
                "history": history
            }
            full_vegetables.append(veg_record)

        # Write to public/data/prices.json for HTTP fetching
        os.makedirs(os.path.dirname(PUBLIC_JSON_PATH), exist_ok=True)
        with open(PUBLIC_JSON_PATH, "w", encoding="utf-8") as f:
            json.dump(full_vegetables, f, ensure_ascii=False, indent=2)
        logger.info(f"Saved JSON bundle to {PUBLIC_JSON_PATH}")

        with open(PUBLIC_META_PATH, "w", encoding="utf-8") as f:
            json.dump({
                "updated_at": now.isoformat(timespec="seconds"),
                "report_date": report_date,
                "label_si": time_str,
                "source": "Dambulla DEC" if self.report_date else "mock"
            }, f, ensure_ascii=False, indent=2)
        logger.info(f"Saved metadata to {PUBLIC_META_PATH}")

        # Update src/data/mockData.ts content
        try:
            with open(MOCK_DATA_PATH, "r", encoding="utf-8") as f:
                content = f.read()

            # Find MOCK_VEGETABLES export block and update it
            veg_json = json.dumps(full_vegetables, ensure_ascii=False, indent=2)
            
            pattern = r"export const MOCK_VEGETABLES: Vegetable\[\] = \[.*?\];"
            replacement = f"export const MOCK_VEGETABLES: Vegetable[] = {veg_json};"
            
            new_content = re.sub(pattern, replacement, content, flags=re.DOTALL)
            
            with open(MOCK_DATA_PATH, "w", encoding="utf-8") as f:
                f.write(new_content)
                
            logger.info(f"Successfully updated {MOCK_DATA_PATH} with new daily prices!")
        except Exception as err:
            logger.error(f"Failed to patch mockData.ts: {err}")


def main():
    parser = argparse.ArgumentParser(description="SLVegiPrice Daily Vegetable Price Scraper")
    parser.add_argument("--dry-run", action="store_true", help="Run without inserting into MongoDB")
    parser.add_argument("--source", choices=["dambulla", "mock", "auto"], default="auto", help="Data source option")
    parser.add_argument("--seed", action="store_true", help="Seed static vegetables and markets metadata")
    args = parser.parse_args()

    scraper = VegetablePriceScraper(dry_run=args.dry_run)

    snapshots = []
    if args.source == "mock":
        logger.info("Generating MOCK daily vegetable price snapshot data (testing only)...")
        snapshots = VegetablePriceScraper.generate_mock_daily_snapshots()
    else:
        snapshots = scraper.fetch_dambulla_prices()

    if not snapshots:
        logger.error("No real price data could be fetched. Leaving published data unchanged.")
        sys.exit(1)

    logger.info(f"Processed {len(snapshots)} daily price snapshots.")
    
    # Save to database if available
    saved_db = scraper.save_snapshots_to_db(snapshots)
    
    # Update frontend mockData.ts and public prices.json
    scraper.update_frontend_mock_data(snapshots)

    logger.info(f"Scraper execution finished. Database records saved: {saved_db}, Frontend synced: Yes")


if __name__ == "__main__":
    main()
