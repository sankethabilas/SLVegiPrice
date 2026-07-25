# 🥗 "අද එළවළු මිල" — Sri Lanka Daily Vegetable Price Web App

[![React](https://img.shields.io/badge/React-18-blue.svg)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF.svg)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC.svg)](https://tailwindcss.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas_Time--Series-47A248.svg)](https://www.mongodb.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue.svg)](https://www.typescriptlang.org/)

**"අද එළවළු මිල" (Today's Vegetable Price)** is a modern, responsive, mobile-first web application designed for Sri Lankan households, small vendors, farmers, and restaurant buyers. It provides daily vegetable price tracking, multi-market side-by-side comparison, historical price trend visualizers, crowdsourced spot price reporting, WhatsApp share cards, and price alert subscriptions — fully localized in **Sinhala** (with toggleable English and Tamil support).

---

## 🌟 Key Features

### 🇱🇰 1. Sinhala-First & Tri-Lingual Localization
- **Sinhala Default**: Complete interface translated into natural Sinhala (`බණ්ඩක්කා`, `කැරට්`, `වම්බටු`, etc.).
- **Produce Labels**: Sinhala primary name with English translation underneath (e.g., `බණ්ඩක්කා (Ladies Fingers)`).
- **Currency & Date**: Prices in **රු. (Rs.)** (e.g. `රු. 280.00 / kg`), with Sinhala date formatting (`2026 ජූලි 25`).
- **Language Switcher**: Persistent header toggle for **සිංහල**, **English**, and **தமிழ்**.
- **Font Integration**: Powered by Google Fonts **Noto Sans Sinhala**.

### 📊 2. Price Table & Mobile Card View
- Dual view modes: Widescreen Tabular View vs. Mobile Stacked Card View.
- Wholesale Min-Max price range, calculated average price, estimated retail price, 24h % change indicator, official data source, and reported timestamp.

### ⚡ 3. Today's Top Movers Strip
- Live ticker highlighting top price drops (මිල අඩු වූ - green) and price spikes (මිල වැඩි වූ - amber).

### 🔄 4. Market Side-by-Side Comparison Matrix
- Compare produce prices side-by-side across Sri Lanka's major economic centers:
  - **Pettah (පිටකොටුව)**
  - **Dambulla (දඹුල්ල)**
  - **Narahenpita (නාරාහේන්පිට)**
  - **Kandy (මහනුවර)**
  - **Nuwara Eliya (නුවරඑළිය)**
  - **Meegoda (මීගොඩ)**
  - **Keppetipola (කැප්පෙටිපොළ)**
  - **Thambuttegama (තඹුත්තේගම)**
- Automatic **Cheapest Market (අඩුම මිල ඇති මධ්‍යස්ථානය)** highlighter with price difference calculation.

### 📈 5. Price Trend Visualizer
- Interactive 7-day and 30-day historical area charts powered by Recharts with high, low, and average price benchmarks.

### 🛒 6. Shopping List & Cost Estimator
- Add vegetables, adjust quantity in kg or units, choose target economic center, and calculate real-time estimated expenditure in **රු.**. Includes printing/export capabilities.

### 🔔 7. Price Alerts Manager
- Set price threshold alerts for produce (e.g., "කැරට් මිල රු. 200ට වඩා අඩු වූ විට දන්වන්න") via **WhatsApp**, **SMS**, or **Email**.

### 👥 8. Crowdsourced Spot Price Layer & Reputation System
- Shopper, vendor, and farmer spot price submissions.
- Built-in **Outlier Moderation Logic** (>40% deviation from official average flagged for review).
- Reporter reputation scores and verification streak counters (e.g., `🔥 12 තහවුරු කළ වාර්තා`).

### 👁️ 9. Accessibility / Simple Mode Toggle
- One-click **Large Text Mode (ලොකු අකුරු මාදිලිය)** with high-contrast elements for older or less tech-savvy users.

### 📲 10. WhatsApp Share Card Generator
- Auto-generates clean, shareable text cards formatted for Sri Lankan WhatsApp groups and social sharing.

---

## 🏛️ Data Provenance & Methodology

The application aggregates official price data from primary government sources:
1. **HARTI** — Hector Kobbekaduwa Agrarian Research and Training Institute (Daily wholesale/retail prices)
2. **Department of Agriculture (DOA SHEP InfoHub)** — Regional district prices
3. **Department of Census & Statistics (DCS)** — Weekly retail price index
4. **Central Bank of Sri Lanka (CBSL)** — Daily Commodity Price Reports

---

## 🗄️ MongoDB Architecture

The database `sl_vegi_price` is structured as follows:

```js
// markets collection
{ id: "pettah", name_si: "පිටකොටුව", region_si: "කොළඹ", isMajorHub: true, latitude: 6.936, longitude: 79.853 }

// vegetables collection
{ id: "carrot", name_si: "කැරට්", name_en: "Carrot", category: "upcountry", in_season_months: [1,2,3,4,8,9,10,11,12] }

// price_snapshots (Time-Series Collection)
{ reported_at: ISODate(), meta: { vegetable_id, market_id, source: "HARTI" }, price_min, price_max, price_avg, price_retail_avg }

// spot_reports (Crowdsourced Reports)
{ vegetable_id, market_id, reporter_name, reporter_type, price, status: "verified", reported_at, upvotes, isOutlier }

// price_alerts (Alert Subscriptions)
{ vegetable_id, target_price, condition: "below", notify_channel: "whatsapp", contact, active: true }
```

### Database Indexes:
- `spot_reports`: Compound index `{ vegetable_id: 1, market_id: 1, reported_at: -1 }`
- `price_alerts`: Index `{ vegetable_id: 1, active: 1 }`

---

## 💻 Tech Stack

- **Frontend**: React 18, Vite 5, TypeScript 5, Tailwind CSS 3.4
- **Icons & UI**: Lucide React, Framer Motion
- **Charts**: Recharts
- **Database**: MongoDB (Atlas Time-Series) via `mongodb-mcp-server`
- **Typography**: Google Noto Sans Sinhala

---

## 🛠️ Getting Started Locally

### Prerequisites
- Node.js (v18+)
- npm or yarn

### Installation

```bash
# Clone repository
git clone https://github.com/sankethabilas/SLVegiPrice.git

# Navigate to project directory
cd SLVegiPrice

# Install dependencies
npm install

# Run development server
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## 📦 Building for Production

```bash
# Compile TypeScript and build production bundle
npm run build

# Preview build locally
npm run preview
```

---

## 📜 License

MIT License. Designed with ❤️ for Sri Lanka.
