# 🥗 "අද එළවළු මිල" — Sri Lanka Daily Vegetable Price Web App

[![React](https://img.shields.io/badge/React-18-blue.svg)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF.svg)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC.svg)](https://tailwindcss.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas_Time--Series-47A248.svg)](https://www.mongodb.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue.svg)](https://www.typescriptlang.org/)

**"අද එළවළු මිල" (Today's Vegetable Price)** is a modern, responsive, mobile-first web application designed for Sri Lankan households, small vendors, farmers, and restaurant buyers. It shows official daily wholesale vegetable prices from Sri Lankan economic centres, with multi-market comparison, price trend charts, a shopping list estimator and WhatsApp share text — localized in **Sinhala** (with toggleable English and Tamil support).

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
- Compare produce prices side-by-side across the economic centres that published prices in the last 3 days:
  - **Dambulla (දඹුල්ල)**, **Peliyagoda (පෑලියගොඩ)**, **Kandy (මහනුවර)**, **Nuwara Eliya (නුවරඑළිය)**, **Meegoda (මීගොඩ)**, **Thambuttegama (තඹුත්තේගම)**, **Bandarawela (බණ්ඩාරවෙල)**, **Veyangoda (වෑයන්ගොඩ)**, **Keppetipola (කැප්පෙටිපොළ)**, **Norochcholai (නොරොච්චෝලේ)**
- "All markets" shows the **median** across the markets that reported each vegetable.
- Automatic **Cheapest Market (අඩුම මිල ඇති මධ්‍යස්ථානය)** highlighter with price difference calculation.

### 📈 5. Price Trend Visualizer
- Interactive 7-day historical area chart powered by Recharts with high, low, and average price benchmarks.

### 🛒 6. Shopping List & Cost Estimator
- Add vegetables, adjust quantity in kg or units, choose target economic center, and calculate estimated expenditure in **රු.** (retail is estimated as wholesale × 1.25). Includes printing/export capabilities.

### 🔜 7. Coming Soon
- **Price alerts** and **crowdsourced spot price reports** are visible in the UI as "coming soon". They need a backend and are not live yet.

### 👁️ 8. Accessibility / Simple Mode Toggle
- One-click **Large Text Mode (ලොකු අකුරු මාදිලිය)** with high-contrast elements for older or less tech-savvy users.

### 📲 9. WhatsApp Share Card Generator
- Auto-generates clean, shareable text cards formatted for Sri Lankan WhatsApp groups and social sharing.

---

## 🏛️ Data Provenance & Methodology

Prices come from two official sources, fetched by `scripts/scraper.py`:
1. **Dambulla Dedicated Economic Centre** ([dambulladec.com](https://dambulladec.com)): daily wholesale min/max prices and price history for Dambulla.
2. **HARTI** (Hector Kobbekaduwa Agrarian Research and Training Institute), via [GoviSaviya](https://govisaviya.lk): daily wholesale prices for the other economic centres.

A GitHub Actions workflow (`.github/workflows/daily-scraper.yml`) runs the scraper at **06:00 and 18:00 Sri Lanka time**. It commits `public/data/prices.json` and `public/data/meta.json`, which triggers a Netlify redeploy. Markets whose latest prices are more than 3 days old are left out. If no source returns data, the run fails and the published data stays as it was.

Run it locally:

```bash
pip install requests pymongo python-dotenv
python scripts/scraper.py --dry-run      # fetch real prices, skip MongoDB
python scripts/scraper.py --source mock  # random test data, never for production
```

---

## 🗄️ MongoDB

When `MONGODB_URI` is set, each run also inserts the day's snapshots into the `price_snapshots` collection of the `sl_vegi_price` database:

```js
{ reported_at: ISODate(), meta: { vegetable_id, market_id, source }, price_min, price_max, price_avg, price_retail_avg, prev_day_avg }
```

---

## 💻 Tech Stack

- **Frontend**: React 18, Vite 5, TypeScript 5, Tailwind CSS 3.4
- **Icons & UI**: Lucide React, Framer Motion
- **Charts**: Recharts
- **Data pipeline**: Python scraper + GitHub Actions, optional MongoDB Atlas
- **Typography**: Google Noto Sans Sinhala

---

## 🛠️ Getting Started Locally

### Prerequisites
- Node.js (v18+)
- npm or yarn

### Installation

```bash
# Navigate to project directory
cd SLVegiPrice

# Install dependencies
npm install

# Run development server
npm run dev
```



---

## 📦 Building for Production

```bash
# Compile TypeScript and build production bundle
npm run build

# Preview build locally
npm run preview
```

---

## 📱 Expo Go App (`mobile/`)

A React Native (Expo) version of the app. It imports the web app's types, translations, price logic and data straight from `src/` and `public/`, and its screens follow the web components one-to-one using the same colours and Noto Sans Sinhala font.

```bash
cd mobile
npm install
npx expo start          # scan the QR code with Expo Go (Android) or the Camera app (iOS)
npx expo start --tunnel # if the phone is not on the same Wi-Fi as your PC
```

Install **Expo Go** from the Play Store / App Store. It must match the project's Expo SDK version (see `mobile/package.json`).

**Prices:** the app shows the copy of `public/data/*.json` bundled at build time, then fetches the live files from GitHub (`raw.githubusercontent.com`). The live fetch only works if the repository is public. To use another source, copy `mobile/.env.example` to `mobile/.env` and set `EXPO_PUBLIC_DATA_BASE_URL`, for example to the Netlify site or to `http://<your-pc-ip>:3000/data` while `npm run dev` is running.

## 📱 Capacitor App (Android & iOS)

The mobile app is the same React code wrapped with [Capacitor](https://capacitorjs.com/), so the screens, translations, styles and workflows match the website. The native projects are in `android/` and `ios/`.

**Prerequisites:** Android Studio for Android. A Mac with Xcode for iOS. Gradle needs JDK 17–21, so if your default Java is newer, set `JAVA_HOME` to a JDK 21 install.

```bash
npm run build:mobile   # builds the web app in "mobile" mode and copies it into android/ and ios/
npm run android        # opens the Android project in Android Studio; run it on an emulator or device
npm run ios            # (on a Mac) opens the iOS project in Xcode
```

Run `npm run build:mobile` again after every change to `src/`.

**Prices in the app:** `.env.mobile` points `VITE_DATA_BASE_URL` at `public/data/*.json` on GitHub (`raw.githubusercontent.com`). Each scraper run therefore reaches the app without a new release, but the repository has to stay public. The JSON bundled at build time is only used as a fallback. To add a link to the website in share texts, set `VITE_SITE_URL` in `.env.mobile`.

**Differences from the website:**
- The share button opens the phone's share sheet (WhatsApp etc.) instead of copying to the clipboard.
- The shopping list is shared as text instead of printed.
- The Android back button closes the open panel first.

## 📜 License

MIT License. Designed with ❤️ for Sri Lanka.
