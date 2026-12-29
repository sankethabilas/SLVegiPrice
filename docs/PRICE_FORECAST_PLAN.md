# Vegetable price forecast: data check and implementation plan

Date: 2026-12-29. Status: Phases 1-3 built (scripts/forecast, data/history, forecasts.json and the app UI). Phase 4 tested; results at the end of section 8.

## 1. Goal

Show farmers and buyers the expected Dambulla wholesale price for each vegetable at five horizons:
tomorrow, +2 days, +3 days, +7 days and +30 days.

Each forecast is a central price plus a likely range. The range matters: most of these prices move
about 10% from one market day to the next, so a single exact number would mislead people.

**Not in version 1:** forecasts for the other nine markets, retail price forecasts, buy/sell advice,
deep learning models, and a separate model server.

## 2. Verdict

It is feasible, and the data for a first version is available today.

- The Dambulla API the scraper already uses returns daily history back to 2025-05-05.
- A trial model beat the "same price as today" guess at all five horizons.
- The gain is modest. It is supported for 1 to 7 days (weakest at +2 days) and not yet proven for 30 days.

## 3. Data availability (checked 2026-12-29)

| Source | What it has | Use |
|---|---|---|
| Dambulla DEC API, `/product/{id}/history?range=all&maxPoints=1000` | 87 products, 44,380 daily rows, 2025-05-05 to today. Min and max price. About 540 market days for most of our vegetables, longest gap 6 days | **Main training data** |
| CRAN package [`vegetablesSriLanka`](https://cran.r-project.org/web/packages/vegetablesSriLanka/index.html) | 62,908 daily rows, 2016-08-01 to 2026-03-10, Dambulla and Pettah, wholesale and retail, taken from Central Bank daily reports. GPL-3 | **Phase 4: adds many past seasons**, mainly to help the 30-day forecast. Documentation read; data not downloaded yet |
| GoviSaviya API (HARTI prices) | Only about the last 24 days for the crop checked. Parameters asking for more were ignored | Too short to train on. Start storing it now for later |
| Our MongoDB `price_snapshots` | 85 rows from one scrape, dated 2026-12-04 and 2026-12-05 | Not usable (see section 4) |
| [WFP food prices on HDX](https://data.humdata.org/dataset/wfp-food-prices-for-sri-lanka) | Carrot, cabbage, tomato, eggplant and others, 39 markets, 2020-01 to 2025-09, dated mid-month | Too coarse for daily forecasts |
| Open-Meteo archive | Daily rain and temperature, no rainfall gaps for the one location and period tested | Phase 4 experiment |

### Data quality

- **Missing days:** the market has prices on about 540 of 604 calendar days. Fill gaps with the last
  known price for features, but never use a filled day as a training target or for scoring.
- **Zero prices:** `Potatoes - Nuwaraeliya` contains at least one 0. Drop prices of 0 or less.
- **Large jumps:** most vegetables have 12 to 27 day-to-day moves above 50%. Some are real, some may be
  typing errors. Train on absolute error, which is less sensitive to outliers.
- **Less than two years of history:** the model has seen many months only once, so it cannot yet learn
  seasons reliably. This is probably the main limit on the 30-day forecast.
- **`maxPoints` limit:** the API allows at most 1000 points, and a longer date range came back with days
  grouped together. We are at about 540, so save our own copy instead of relying on `range=all` for ever.

## 4. Problems found that should be fixed first

1. **Price history is not being saved.** The scraper's GitHub Action has no `MONGODB_URI`. Today's run
   logged `MONGODB_URI is not set` and `Database records saved: 0`. `prices.json` keeps only 14 days.
2. **Big onion has disappeared from the live site.** The scraper looks for `Big Onion Lanka`, which is not
   in the current Dambulla list, and for GoviSaviya's `Big-onion Local`, which Peliyagoda does not list
   either. Dambulla has `Big Onion Import` with 536 days of prices, and GoviSaviya has `B'Onion Imported`.
   Fix: add these as second choices. Do not join local and imported prices into one training series.

## 5. Trial results

Method: one LightGBM model per horizon, trained on 76 products together and scored on our 12 vegetables
(using imported big onion). For each month from June to December 2026, it was trained only on prices known
before that month. The 30-day test covers June to November.

Average percentage error (lower is better):

| Horizon | Same as today | 7-day average | Model | Improvement, 95% interval (points) |
|---|---|---|---|---|
| +1 day | 12.3% | 13.5% | **11.5%** | 0.2 to 1.4 |
| +2 days | 13.7% | 14.4% | **13.0%** | 0.0 to 1.3 |
| +3 days | 15.5% | 15.1% | **13.9%** | 1.0 to 2.0 |
| +7 days | 18.9% | 19.3% | **17.6%** | 0.5 to 2.1 |
| +30 days | 33.9% | 33.4% | **28.8%** | -1.2 to 12.3 (not proven) |

- **Improvement** is measured against "same as today".
- **Direction:** when the price moved more than about 5%, the model called up or down correctly 68% of the
  time for tomorrow, and 62% to 65% for the other horizons.
- **Range:** the "80%" range contained the real price 76% to 79% of the time up to 7 days, but only 69% at
  30 days. It needs widening.
- **Easiest:** imported big onion, potato and gotukola (5% to 8% error for tomorrow).
- **Hardest:** lime, tomato, cabbage, green chilli and okra (36% to 43% error at 30 days).
- **Rejected idea:** switching to "same as today" for vegetables where the model had been losing. It was
  worse at every horizon than using the model throughout.

Published work points the same way. A [2026 study](https://arxiv.org/abs/2606.29248) of 12 Sri Lankan
vegetables also chose gradient-boosted trees (XGBoost and LightGBM), with weather and fuel cost inputs.

## 6. Approaches

| Approach | For | Against |
|---|---|---|
| **A. LightGBM, retrained in GitHub Actions, published as JSON (recommended)** | Tested above. Trains fast on a CPU. No server or extra hosting. Same delivery path as today's prices | Learns little about seasons until older data is added |
| B. ARIMA or Prophet, one model per vegetable | Simple to explain | Does not learn across vegetables. Not tested here |
| C. LSTM or other deep learning | Popular in published studies | Usually needs more than 540 days of data, is slower to train and harder to maintain. Not tested here |

## 7. Design

```
hourly GitHub Action
  scraper.py            -> prices.json, meta.json          (as today)
  forecast/store.py     -> adds new days to data/history/dambulla.csv
  forecast/predict.py   -> trains, writes public/data/forecasts.json
  commit + push         -> Netlify, mobile app and WhatsApp bot read the JSON
```

- **Retrain whenever new prices arrive.** The trial ran 102 model fits in 94 seconds on this PC. A normal
  run needs 15 (5 horizons x 3 outputs), so there are no model files to store or version.
- **History lives in a CSV in the repo.** It needs no secret, and every change is visible in git. MongoDB
  can be an extra copy once the secret is added.
- **Forecasting can never block prices.** The step uses `continue-on-error: true`. If it fails, the site
  shows new prices and hides forecasts made for an older price date.

### Model

- **Target:** `log(price on day t+h / price on day t)`, where price is the average of min and max.
- **Inputs:** price changes over 1, 2, 3, 5, 7, 14 and 30 days; distance from the 7, 14, 30 and 60-day
  averages; recent volatility; min-max spread; price level; day of week; time of year; average change
  across the whole market; vegetable.
- **Outputs:** median, 10% and 90% levels for each horizon. Widen the range using recent errors until
  about 80% of real prices fall inside it.
- **Day +0 is the latest published price date, not the clock.** Before Dambulla publishes, "tomorrow" may
  already be today, so the app always shows the actual date.

### `forecasts.json`

```json
{
  "base_date": "2026-12-29",
  "market_id": "dambulla",
  "items": {
    "carrot": {
      "base_price": 800,
      "forecasts": [
        { "h": 1, "date": "2026-12-30", "price": 790, "low": 660, "high": 930, "typical_error_pct": 12 }
      ]
    }
  }
}
```

The forecast numbers above and below show the format only. They are not real forecasts.

### What users see

```
Carrot - price forecast (Dambulla, wholesale)        Estimate
 Tomorrow      +2 days       +3 days       Next week     Next month
 30 Dec        31 Dec        1 Jan         5 Jan         28 Jan
 Rs 790        Rs 780        Rs 770        Rs 740        Rs 600-900
 660-930       640-950       610-960       560-960       low confidence
```

- The trend chart continues as a dashed line with a shaded range.
- Next month shows a range only, labelled low confidence, until it passes the test in section 9.
- All text in Sinhala, English and Tamil, with a short "estimate, not a guarantee" note.

## 8. Work plan

### Phase 1: save the data

1. `scripts/scraper.py`: add the imported big onion names as second choices.
2. `scripts/forecast/store.py`: download full history once, then add or correct recent days. Key: product
   and date. Drop prices of 0 or less.
3. Also save each day's GoviSaviya prices to `data/history/harti.csv` for future market forecasts.
4. `.github/workflows/daily-scraper.yml`: run the store step and commit the CSV files. The commit step
   currently exits early if `prices.json` is unchanged, so its check must include the new files.
5. You: add the `MONGODB_URI` secret in GitHub if you also want history in MongoDB.

**Done when:** two runs in a row create no duplicate rows, and a new market day adds rows by itself.

### Phase 2: model and accuracy report

1. `scripts/forecast/features.py`: one feature function, used by both training and prediction.
2. `scripts/forecast/backtest.py`: the monthly test from section 5, saved to `data/forecast/backtest.json`.
3. `scripts/forecast/predict.py`: train, predict, widen ranges, write `public/data/forecasts.json`.
4. `scripts/forecast/requirements.txt`: pinned `pandas`, `numpy`, `lightgbm`, `scikit-learn`.
5. Tests: features never use future prices; gaps and zeros are handled; low <= price <= high; dates are
   correct across month and year ends.
6. Append every forecast to `data/forecast/log.csv` and score it when the real price arrives.

**Done when:** the backtest reproduces section 5 closely and the tests pass.

### Phase 3: show it to users

1. `src/types/index.ts`: add `Forecast` types (the mobile app already re-exports this file).
2. `src/App.tsx` and `mobile/src/data.ts`: load `forecasts.json`. A missing file must not break the page.
3. `PriceTrendChart.tsx` (web and mobile): five forecast cards, dashed line and range.
4. `src/utils/translations.ts`: Sinhala, English and Tamil text.
5. `src/utils/legal.ts`, `LegalPage.tsx` and `AboutDataModal.tsx`: explain the method and its limits.
6. `server/src/index.ts`: add `/api/data/forecasts.json`, only needed if apps read from the server.
7. `whatsapp-bot/src/message.ts`: optional "expected tomorrow" line, after two good weeks live.

**Done when:** web and mobile show forecasts in three languages, and still work with the file missing.

### Phase 4: improve accuracy

Test one change at a time. Keep it only if the backtest improves.

1. Add the CRAN data for 2016 to 2025. First compare it with the Dambulla API over the shared period
   (May 2025 to March 2026), because the two sources may record prices differently.
2. Rainfall in growing areas over the previous 3 to 60 days.
3. Public holidays and festival periods, such as Avurudu, Vesak and Christmas.
4. Fuel prices (source still to be found).
5. Peliyagoda and other markets, once about a year of our own HARTI data exists.

**Results (2026-12-29)**, from `scripts/forecast/experiments.py`, saved in `data/forecast/experiments.json`.
Average percentage error of the model, same monthly backtest as section 5:

| Change | Mean | +1 day | +2 days | +3 days | +7 days | +30 days | Decision |
|---|---|---|---|---|---|---|---|
| None (baseline) | 16.92 | 11.49 | 12.93 | 13.97 | 17.61 | 28.62 | |
| Holidays and festivals | 16.91 | 11.48 | 12.98 | 13.92 | 17.67 | 28.51 | Rejected: no gain |
| Rainfall, 4 growing areas | 16.77 | 11.49 | 12.99 | 13.94 | 17.35 | 28.10 | Rejected: small gain, needs a second live data feed |
| CRAN history 2016-2025 | **16.29** | **11.22** | 12.82 | 13.81 | 17.21 | **26.38** | **Kept, switched off** (see below) |
| CRAN + rainfall | 16.28 | 11.23 | 12.75 | 13.77 | 17.10 | 26.54 | Rejected: same as CRAN alone |

- **CRAN data matches the Dambulla API.** Over 153 to 194 shared days per vegetable, the median ratio is 1.00
  and 93% to 100% of CRAN prices fall inside the API's min-max range (potato: 73%). It covers 9 of our 12
  vegetables (not leeks, okra or gotukola).
- **With CRAN, +30 days passes one of its two release checks.** Its improvement interval is 2.1 to 14.9 points,
  above zero. Only 74% of real prices fell in its range (the rule needs 75%), so it stays range-only.
- **CRAN is behind a switch.** `FORECAST_USE_CRAN=1` turns it on (needs `requirements-experiments.txt`).
  It stays off until the maintainer (Thiyanga S. Talagala, ttalagala@sjp.ac.lk) agrees to forecasts built
  from the GPL-3 data being published. Raw data is cached in `data/external/`, which is not committed.
- **Fuel prices: not tested.** No dated price history was found, only news items and gazette notices.
- **Other markets: not yet possible.** HARTI history in `data/history/harti.csv` started on 2026-12-29;
  revisit around December 2027.

## 9. Release rules

| Check | Rule |
|---|---|
| Show +1 to +7 days | Backtest error is lower than "same as today" |
| Show a single price for +30 days | Improvement interval is entirely above zero, and at least 75% of real prices fall in the range |
| Hide a horizon | Live error over the last 30 scored days is worse than "same as today" |
| Hide all forecasts | Forecast `base_date` is older than the published price date |

## 10. Risks

- **People may lose money by trusting a forecast.** Always show the range, the typical error and the note.
- **The Dambulla API may change or close.** Our own CSV keeps the history, and forecasts hide themselves.
- **Permission.** I have not reviewed terms of use for the Dambulla or GoviSaviya data. Check them, or ask
  both organisations, before promoting forecasts widely.
- **Licence.** The CRAN package is GPL-3. Credit it, keep its raw data out of this repo, and check with its
  maintainer before redistributing anything built from it.
- **Sudden shocks** such as floods, import bans or fuel changes cannot be predicted from past prices.

## 11. Dependencies

| Need | Status |
|---|---|
| Python packages `pandas`, `numpy`, `lightgbm`, `scikit-learn` | Installed on this PC. Must be added to the GitHub Action |
| `pyreadr` or R, to read the CRAN data | Phase 4 only |
| Charts (`recharts`) | Already in the web app |
| GPU, model server, paid API | Not needed |
