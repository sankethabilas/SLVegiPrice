# SLVegiPrice ("අද එළවළු මිල") — Comprehensive System Documentation

**System Title:** SLVegiPrice — Sri Lanka Daily Vegetable Price Intelligence Platform  
**Sinhala Title:** "අද එළවළු මිල"  
**Version:** 1.0.0  
**Classification:** Technical Architecture & System Reference Manual  
**Last Updated:** October 2026  
**Repository:** `sankethabilas/SLVegiPrice`  

---

## 1. Executive Summary

**SLVegiPrice ("අද එළවළු මිල")** is an open-source, mobile-first agricultural price intelligence web application and automated ETL data pipeline tailored for the Sri Lankan economy. It empowers Sri Lankan consumers, farming communities, small retail vendors, and commercial buyers by democratizing daily wholesale and retail vegetable price information across major Dedicated Economic Centres (DECs).

The platform bridges a persistent information asymmetry in Sri Lanka's domestic food supply chain by ingesting official daily price bulletins from government institutes, normalising and enriching the data, estimating realistic retail prices, visualizing temporal price trends, facilitating multi-market arbitrage comparisons, and enabling crowdsourced community spot reporting.

### Core Objectives
1. **Price Transparency:** Deliver transparent wholesale and estimated retail pricing for common domestic vegetables.
2. **Localization First:** Prioritize natural Sinhala (`සිංහල`) language and cultural context while maintaining toggleable support for English and Tamil.
3. **Low-Bandwidth Mobile Optimization:** Operate seamlessly on budget smartphones and fluctuating 3G/4G connectivity typical of rural agricultural corridors.
4. **Resilient Data Ingestion:** Automate daily collection of official agricultural bulletins with graceful degradation and stale data flagging.

---

## 2. Agricultural & Socio-Economic Context

### 2.1 The Sri Lankan Market Problem
In Sri Lanka, fresh vegetable prices experience intense daily and seasonal volatility driven by:
- Monsoon weather cycles (Yala and Maha seasons).
- Fuel and transport logistical bottlenecks connecting Upcountry (*උඩරට*) farming districts (Nuwara Eliya, Welimada, Badulla) and Lowcountry (*පහතරට*) producers (Dambulla, Anuradhapura, Monaragala) to urban demand hubs in Colombo and Gampaha.
- Intermediary markups and lack of direct price discovery for farmers and household consumers.

### 2.2 Key Economic Centers Covered
| Economic Centre | Sinhala Name | Region | Classification | Primary Produce Focus |
|:---|:---|:---|:---|:---|
| **Dambulla DEC** | දඹුල්ල | Central / Matale | National Distribution Hub | Lowcountry & Upcountry Aggregation |
| **Peliyagoda / Pettah** | පෑලියගොඩ / පිටකොටුව | Western / Colombo | Primary Urban Terminal | Bulk Commercial Distribution |
| **Kandy** | මහනුවර | Central / Kandy | Regional Wholesale Hub | Mixed Upcountry Produce |
| **Nuwara Eliya** | නුවරඑළිය | Central Highland | Origin Assembly Market | High-altitude crops (Carrot, Leeks, Cabbage) |
| **Meegoda** | මීගොඩ | Western / Colombo | Regional Distribution Hub | Perishable greens, local veggies |
| **Thambuttegama** | තඹුත්තේගම | North Central | Lowcountry Assembly Hub | Brinjal, Pumpkin, Snake gourd, Okra |
| **Bandarawela / Keppetipola** | බණ්ඩාරවෙල / කැප්පෙටිපොළ | Uva Province | Farmgate Assembly Hub | Potatoes, Beans, Cabbage |
| **Veyangoda** | වේයන්ගොඩ | Western / Gampaha | Intermediate Distribution Hub | Mixed wholesale distribution |

---

## 3. High-Level System Architecture

SLVegiPrice adopts a **Decoupled Client-Side SPA + Scheduled Ingestion Pipeline + Dual Persistence Engine**:

```
+-----------------------------------------------------------------------------------+
|                           EXTERNAL DATA SOURCES                                   |
|  +----------------------------+        +----------------------------------------+ |
|  | Dambulla DEC Public API    |        | HARTI via GoviSaviya REST API          | |
|  | (api.dambulladec.com)      |        | (govisaviya.lk/api/prices/market)       | |
|  +----------------------------+        +----------------------------------------+ |
+-----------------------------------+-----------------------------------------------+
                                    |
                                    v
+-----------------------------------------------------------------------------------+
|                        AUTOMATED INGESTION & ETL PIPELINE                         |
|                                                                                   |
|  [Windows Task Scheduler / Python Daemon: scheduler.py @ 06:00 AM SLST]           |
|                                   |                                               |
|                                   v                                               |
|  [ETL Orchestrator: scripts/scraper.py]                                           |
|    - Normalizes produce catalog names (e.g., 'Nuwaraeliya Carrot' -> 'carrot')    |
|    - Computes Estimated Retail Prices (Wholesale Avg x 1.25)                      |
|    - Computes 24-hour price change percentage                                     |
|    - Evaluates data freshness (Prunes markets with data older than STALE_DAYS = 3)|
|    - Aggregates multi-market median benchmarks for 'All Markets' summary          |
+-----------------------------------+-----------------------------------------------+
                                    |
          +-------------------------+-------------------------+
          |                                                   |
          v                                                   v
+----------------------------+             +----------------------------------------+
|   MONGODB ATLAS / LOCAL    |             | STATIC PRODUCTION EXPORT ARTIFACTS     |
|   Database: sl_vegi_price  |             |                                        |
|   - markets                |             | - public/data/prices.json (Live data)  |
|   - vegetables             |             | - public/data/meta.json   (Timestamps) |
|   - price_snapshots (TS)   |             | - src/data/mockData.ts    (Dev Bundle) |
|   - spot_reports           |             +----------------------------------------+
|   - price_alerts           |                                |
+----------------------------+                                v
                                           +----------------------------------------+
                                           | FRONTEND WEB APPLICATION (SPA)         |
                                           |                                        |
                                           | React 18 + Vite 5 + TypeScript 5       |
                                           | Tailwind CSS 3.4 + Framer Motion       |
                                           | Recharts + Lucide Icons                |
                                           | Tri-Lingual Engine (Sinhala Default)   |
                                           | Mobile Card View & Desktop Table View  |
                                           | Offline Caching & Shopping List Drawer |
                                           +----------------------------------------+
```

### Key Architectural Strengths:
1. **Zero Cold-Start Latency:** By serializing the latest validated prices into static assets (`public/data/prices.json`), browser clients retrieve data via high-speed HTTP GET with cache-busting timestamps without waiting for backend cold starts.
2. **Defensive Ingestion:** If remote government APIs fail, timeout, or return corrupt data, the ingestion pipeline safely halts without overwriting existing data.
3. **Dual Data Persistence:** Long-term time-series history is persisted in MongoDB for trend analysis, while client-facing payloads remain lightweight and CDN-friendly.

---

## 4. Data Sourcing & ETL Pipeline Specification

### 4.1 Data Sources
1. **Dambulla Dedicated Economic Centre API:**
   - Endpoint: `https://api.dambulladec.com/api/prices`
   - Scope: Daily wholesale prices for vegetables received at Dambulla DEC.
2. **HARTI (Hector Kobbekaduwa Agrarian Research & Training Institute):**
   - Ingested via GoviSaviya API: `https://govisaviya.lk/api/prices/market`
   - Scope: Wholesale market bulletins across Peliyagoda, Kandy, Nuwara Eliya, Meegoda, Thambuttegama, and Bandarawela.
3. **DOA SHEP InfoHub & Department of Census and Statistics:**
   - Secondary cross-referencing benchmarks.

### 4.2 Data Transformation Rules
- **Canonical ID Normalization:** Resolves varied spelling formats across data sources to canonical keys:
  - `"Nuwaraeliya Carrot"` $\rightarrow$ `carrot`
  - `"Lady's Fingers"` / `"Ladies Fingers"` $\rightarrow$ `ladies_finger`
  - `"Big Onion Lanka"` / `"Big-onion Local"` $\rightarrow$ `big_onion`
- **Estimated Retail Price Formula:**
  $$\text{Retail Price} = \text{Wholesale Average} \times 1.25$$
- **24-Hour Delta Calculation:**
  $$\Delta\% = \frac{\text{Price}_{\text{today}} - \text{Price}_{\text{yesterday}}}{\text{Price}_{\text{yesterday}}} \times 100$$
- **Staleness Eviction Policy:** Markets whose data timestamp exceeds 3 calendar days (`STALE_DAYS = 3`) are excluded from active feeds.
- **Cross-Market Median:** When the user selects "All Markets", the displayed price is calculated using the median of all active reporting markets.

### 4.3 Scheduling & Automation
- **Python Daemon:** `scripts/scheduler.py` runs a 24/7 background loop with sleep intervals, triggering `scripts/scraper.py --source auto` at 06:00 AM SLST daily.
- **Windows Task Scheduler:** `scripts/schedule_task.ps1` registers an OS-level task (`SLVegiPriceDailyScraper`) running daily at 6:00 AM with battery tolerance and catch-up execution.

---

## 5. Database Schema & Data Models (MongoDB)

Database Name: `sl_vegi_price`

### 5.1 Collections Overview

#### Collection: `markets`
Stores metadata for Sri Lankan wholesale markets and economic centres.
```json
{
  "_id": { "$oid": "..." },
  "id": "dambulla",
  "name_si": "දඹුල්ල",
  "name_en": "Dambulla",
  "name_ta": "தம்புள்ளை",
  "region": "Central / Matale",
  "region_si": "මධ්‍යම / මාතලේ",
  "isMajorHub": true,
  "latitude": 7.8731,
  "longitude": 80.6517
}
```

#### Collection: `vegetables`
Catalog of supported produce with categorization and localized names.
```json
{
  "_id": { "$oid": "..." },
  "id": "carrot",
  "name_si": "කැරට්",
  "name_en": "Carrot",
  "name_ta": "கேரட்",
  "category": "upcountry",
  "unit": "1 kg",
  "image": "/images/carrot.png",
  "description_si": "නුවරඑළිය සහ කැප්පෙටිපොළ ප්‍රදේශවලින් ප්‍රධාන වශයෙන් සපයනු ලැබේ.",
  "in_season_months": [1, 2, 3, 4, 8, 9, 10, 11, 12]
}
```

#### Collection: `price_snapshots` (Time-Series)
Historical daily price records per vegetable per market.
```json
{
  "_id": { "$oid": "..." },
  "reported_at": { "$date": "2026-10-22T00:00:00Z" },
  "meta": {
    "vegetable_id": "carrot",
    "market_id": "dambulla",
    "source": "Dambulla DEC"
  },
  "price_min": 180.0,
  "price_max": 220.0,
  "price_avg": 200.0,
  "price_retail_avg": 250.0,
  "prev_day_avg": 220.0
}
```

#### Collection: `spot_reports` (Crowdsourced Reports)
Community-submitted spot market prices with trust metrics and outlier flags.
```json
{
  "_id": { "$oid": "..." },
  "id": "rep-1729678200",
  "vegetable_id": "beans",
  "vegetable_name_si": "බෝංචි",
  "market_id": "pettah",
  "market_name_si": "පිටකොටුව",
  "price": 320.0,
  "unit": "1 kg",
  "reporter_type": "vendor",
  "reporter_name": "කේ. ඩී. නිහාල්",
  "reporter_streak": 14,
  "verified": true,
  "upvotes": 8,
  "isOutlier": false,
  "timestamp": "පෙ.ව. 8:15"
}
```

#### Collection: `price_alerts`
User subscriptions for price threshold notifications.
```json
{
  "_id": { "$oid": "..." },
  "id": "alert-1729679100",
  "vegetable_id": "carrot",
  "vegetable_name_si": "කැරට්",
  "target_price": 180.0,
  "market_id": "dambulla",
  "market_name_si": "දඹුල්ල",
  "condition": "below",
  "notify_channel": "whatsapp",
  "contact": "+94771234567",
  "active": true,
  "created_at": "2026-10-22"
}
```

### 5.2 Database Indexes
- `spot_reports`: `{ vegetable_id: 1, market_id: 1, reported_at: -1 }` (compound lookup)
- `price_alerts`: `{ vegetable_id: 1, active: 1 }` (active alert matching)
- `price_snapshots`: Time-series indexed automatically on `reported_at` and `meta` fields.

---

## 6. Frontend Architecture & Component Structure

### 6.1 Component Hierarchy
```
src/
├── App.tsx                     # Main state container & view coordinator
├── main.tsx                    # React DOM root bootstrapping
├── index.css                   # Tailwind imports & custom Sinhala font declarations
├── types/
│   └── index.ts                # TypeScript domain models (Vegetable, Market, PriceRecord)
├── utils/
│   ├── formatters.ts           # Currency (රු.), percentage, and Sinhala date helpers
│   └── translations.ts         # Tri-lingual dictionary (Sinhala, English, Tamil)
├── data/
│   └── mockData.ts             # Default fallback seed data & catalog metadata
└── components/
    ├── Header.tsx              # Sticky navigation, market selector, language switch, sync status
    ├── TopMoversTicker.tsx     # Live price change ticker (spikes & drops)
    ├── CategoryFilter.tsx      # Produce category chips & search bar
    ├── PriceTable.tsx          # Dual-mode view: Data Table vs Mobile Card Grid
    ├── MarketComparison.tsx    # Side-by-side multi-market pricing matrix
    ├── PriceTrendChart.tsx     # Recharts 7/30-day interactive area chart
    ├── ShoppingListDrawer.tsx  # Interactive shopping basket & total cost estimator
    ├── PriceAlertModal.tsx     # Modal to configure WhatsApp/SMS/Email price alerts
    ├── ReportPriceModal.tsx    # Crowdsourced spot price entry with outlier checks
    ├── AboutDataModal.tsx      # Data provenance, methodology & institutional disclaimer
    └── Footer.tsx              # Application footer with source attributions
```

### 6.2 Key UI/UX Capabilities
- **Tri-Lingual Localization:** Powered by `src/utils/translations.ts`. Natural Sinhala grammar and phrasing are applied by default, with instant switching to English (`en`) or Tamil (`ta`).
- **Mobile-First Card View:** On mobile screens, dense tables convert into stacked cards displaying prices, percentage movements, and rapid action triggers (Add to List, Compare, Chart, WhatsApp Share).
- **Today's Top Movers Strip:** Live banner identifying the highest percentage drops (green / emerald badge) and highest price surges (amber / red badge).
- **Market Comparison Matrix:** Highlights the cheapest market across all economic centres in real-time, displaying the net saving per kilogram.
- **Accessibility & Elder Mode:** Toggles high-contrast layout, enlarged font scale, and simplified buttons tailored for older farmers and less tech-savvy users.
- **WhatsApp 1-Click Share Card:** Formats produce prices into ready-to-paste messages with market tags and timestamps for Sri Lankan social and agricultural messaging groups.

---

## 7. Operational Guide & Maintenance

### 7.1 Running Locally
```bash
# Clone and enter the repository
cd d:\projects\SLVegiPrice

# Install frontend dependencies
npm install

# Start Vite development server
npm run dev
```

### 7.2 Triggering Price Scraper Manually
```bash
# Ingest live data from official APIs
python scripts/scraper.py --source auto

# Run dry-run test without writing to disk/database
python scripts/scraper.py --source auto --dry-run

# Run local mock test
python scripts/scraper.py --source mock
```

### 7.3 Windows Task Scheduler Setup
Run PowerShell as Administrator:
```powershell
.\scripts\schedule_task.ps1
```

---

## 8. Troubleshooting & Health Verification

| Symptom | Probable Cause | Remediation |
|:---|:---|:---|
| **"අවධානයට: නවතම නිල මිල..." Warning Banner** | Government APIs have not published new prices for >2 days (weekend/holiday). | Normal behavior. System gracefully displays latest known prices with warning. |
| **MongoDB Connection Timeout** | MongoDB service down or invalid `MONGODB_URI` in `.env`. | System automatically falls back to local static JSON (`prices.json`). Ensure MongoDB is running if live write is needed. |
| **Outlier Price Flag on User Report** | Reported price deviates by >40% from official market average. | Outlier moderation protects community integrity; requires moderator review before verified status. |

---

*Document compiled and published for the SLVegiPrice Open Initiative.*
