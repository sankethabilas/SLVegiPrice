import React from 'react';
import { ForecastItem, Vegetable, Language } from '../types';
import { currency, forecastLabel, formatDate, formatPrice, localized } from '../utils/formatters';
import { t } from '../utils/translations';
import { Calendar, TrendingUp, TrendingDown, X } from 'lucide-react';
import { ResponsiveContainer, ComposedChart, Area, Line, XAxis, YAxis, Tooltip, CartesianGrid, ReferenceLine } from 'recharts';

interface PriceTrendChartProps {
  vegetable: Vegetable;
  language: Language;
  // Dambulla forecast made from the latest price shown; omitted when there is none
  forecast?: ForecastItem;
  onClose?: () => void;
}

const DAY_MS = 86_400_000;
// Next month is too far out for the chart line; it shows as a card only
const CHART_MAX_H = 7;
const FORECAST_COLOR = '#0284c7';

const toTs = (iso: string) => Date.parse(`${iso}T00:00:00Z`);
const toIso = (ts: number) => new Date(ts).toISOString().slice(0, 10);

interface ChartPoint {
  ts: number;
  date: string;
  price?: number;
  forecast?: number;
  band?: [number, number];
}

export const PriceTrendChart: React.FC<PriceTrendChartProps> = ({
  vegetable,
  language,
  forecast,
  onClose
}) => {
  // Calculate high, low, avg
  const prices = vegetable.history.map(h => h.price);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const avgPrice = Math.round(prices.reduce((a, b) => a + b, 0) / prices.length);
  const latestPrice = prices[prices.length - 1];
  const lastDay = vegetable.history[vegetable.history.length - 1];

  // Real prices on a date axis (market days have gaps), then the forecast line from the latest real price
  const chartForecasts = (forecast?.forecasts ?? []).filter(f => f.h <= CHART_MAX_H && !f.range_only);
  const data: ChartPoint[] = vegetable.history.map(h => ({ ts: toTs(h.date), date: h.date, price: h.price }));
  if (chartForecasts.length && lastDay) {
    data[data.length - 1] = { ...data[data.length - 1], forecast: lastDay.price, band: [lastDay.price, lastDay.price] };
    chartForecasts.forEach(f => data.push({ ts: toTs(f.date), date: f.date, forecast: f.price, band: [f.low, f.high] }));
  }
  const first = data[0]?.ts ?? 0;
  const spanDays = data.length > 1 ? (data[data.length - 1].ts - first) / DAY_MS : 0;
  const ticks = spanDays > 0 ? [0, 1, 2, 3, 4].map(i => first + Math.round((spanDays * i) / 4) * DAY_MS) : undefined;

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800 mb-8 relative">

      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4 mb-6">
        <div className="flex items-center gap-3">
          <img
            src={vegetable.image}
            alt={localized(vegetable, 'name', language)}
            className="w-14 h-14 rounded-2xl object-cover border-2 border-emerald-500 shadow-md"
          />
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white font-sinhala">
                {localized(vegetable, 'name', language)} - {t('chart_title', language)}
              </h2>
              {onClose && (
                <button onClick={onClose} className="text-slate-400 hover:text-slate-600 sm:hidden">
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-sinhala">
              {t('chart_subtitle', language)}
            </p>
          </div>
        </div>

        {/* Time Selector Pills */}
        <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-700">
          <Calendar className="w-4 h-4 text-emerald-600 dark:text-emerald-400 ml-1" />
          {/* TODO: add a 30-day range once longer history is published (plan Phase 2) */}
          <span className="px-3 py-1 text-xs font-bold rounded-xl bg-emerald-700 text-white shadow-md">
            {t('chart_last_days', language).replace('{n}', String(vegetable.history.length))}
          </span>
        </div>
      </div>

      {/* Stats Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6 font-sinhala">
        <div className="bg-slate-50 dark:bg-slate-800/80 p-3 rounded-2xl border border-slate-200/80 dark:border-slate-700">
          <span className="text-[11px] text-slate-500 dark:text-slate-400 block">{t('chart_today', language)}</span>
          <span className="text-base font-extrabold text-emerald-700 dark:text-emerald-400 font-sans">
            {formatPrice(latestPrice, language)}
          </span>
        </div>

        <div className="bg-slate-50 dark:bg-slate-800/80 p-3 rounded-2xl border border-slate-200/80 dark:border-slate-700">
          <span className="text-[11px] text-slate-500 dark:text-slate-400 block">{t('chart_low', language)}</span>
          <span className="text-base font-bold text-slate-800 dark:text-slate-100 font-sans">
            {currency(language)} {minPrice}
          </span>
        </div>

        <div className="bg-slate-50 dark:bg-slate-800/80 p-3 rounded-2xl border border-slate-200/80 dark:border-slate-700">
          <span className="text-[11px] text-slate-500 dark:text-slate-400 block">{t('chart_high', language)}</span>
          <span className="text-base font-bold text-slate-800 dark:text-slate-100 font-sans">
            {currency(language)} {maxPrice}
          </span>
        </div>

        <div className="bg-slate-50 dark:bg-slate-800/80 p-3 rounded-2xl border border-slate-200/80 dark:border-slate-700">
          <span className="text-[11px] text-slate-500 dark:text-slate-400 block">{t('chart_average', language)}</span>
          <span className="text-base font-bold text-slate-800 dark:text-slate-100 font-sans">
            {currency(language)} {avgPrice}
          </span>
        </div>
      </div>

      {/* Forecast Cards */}
      {forecast && (
        <section className="mb-6 font-sinhala" aria-label={t('forecast_title', language)}>
          <div className="flex items-center gap-2 mb-3">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">{t('forecast_title', language)}</h3>
            <span className="px-2 py-0.5 text-[11px] font-bold rounded-lg bg-sky-100 text-sky-800 dark:bg-sky-900/60 dark:text-sky-200">
              {t('forecast_estimate', language)}
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {forecast.forecasts.map(f => {
              const diff = f.price - forecast.base_price;
              return (
                <div key={f.h} className="bg-sky-50/70 dark:bg-sky-950/30 p-3 rounded-2xl border border-sky-200/80 dark:border-sky-900">
                  <span className="text-[11px] font-bold text-slate-700 dark:text-slate-200 block">{forecastLabel(f.h, language)}</span>
                  <span className="text-[11px] text-slate-600 dark:text-slate-400 block mb-1">{formatDate(f.date, language)}</span>
                  {f.range_only ? (
                    <>
                      <span className="text-sm font-extrabold text-slate-800 dark:text-slate-100 font-sans block">
                        {currency(language)} {f.low}–{f.high}
                      </span>
                      <span className="text-[11px] text-amber-800 dark:text-amber-300 block">{t('forecast_low_confidence', language)}</span>
                    </>
                  ) : (
                    <>
                      <span className="text-base font-extrabold text-sky-800 dark:text-sky-300 font-sans flex items-center gap-1">
                        {formatPrice(f.price, language)}
                        {diff !== 0 && (diff > 0
                          ? <TrendingUp className="w-3.5 h-3.5 text-rose-600" aria-hidden="true" />
                          : <TrendingDown className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />)}
                      </span>
                      <span className="text-[11px] text-slate-600 dark:text-slate-400 font-sans block" title={t('forecast_range', language)}>
                        {f.low}–{f.high}
                      </span>
                    </>
                  )}
                  <span className="text-[10px] text-slate-600 dark:text-slate-400 block mt-1">
                    {t('forecast_typical_error', language).replace('{n}', String(f.typical_error_pct))}
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Chart Canvas */}
      <div className="h-64 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0.0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis
              dataKey="ts"
              type="number"
              scale="time"
              domain={['dataMin', 'dataMax']}
              ticks={ticks}
              tickFormatter={(ts: number) => formatDate(toIso(ts), language)}
              tick={{ fontSize: 11, fill: '#64748b' }}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              domain={['auto', 'auto']}
              tick={{ fontSize: 11, fill: '#64748b' }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(val) => `${currency(language)}${val}`}
            />
            <Tooltip
              content={({ active, payload }) => {
                const point = payload?.[0]?.payload as ChartPoint | undefined;
                if (!active || !point) return null;
                return (
                  <div className="bg-slate-900 text-white p-3 rounded-xl shadow-xl text-xs font-sinhala border border-slate-700">
                    <div className="text-emerald-400 font-bold mb-1">{formatDate(point.date, language)}</div>
                    {point.price === undefined ? (
                      <>
                        <div>{t('forecast_legend', language)}: <strong className="text-white">{currency(language)} {point.forecast} / kg</strong></div>
                        {point.band && <div className="text-slate-300">{t('forecast_range', language)}: {point.band[0]}–{point.band[1]}</div>}
                      </>
                    ) : (
                      <div>{t('chart_avg_price', language)} <strong className="text-white">{currency(language)} {point.price} / kg</strong></div>
                    )}
                  </div>
                );
              }}
            />
            <Area
              type="monotone"
              dataKey="price"
              stroke="#10b981"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorPrice)"
              activeDot={{ r: 6, fill: '#059669', stroke: '#ffffff', strokeWidth: 2 }}
            />
            {chartForecasts.length > 0 && (
              <Area type="monotone" dataKey="band" stroke="none" fill={FORECAST_COLOR} fillOpacity={0.15} activeDot={false} />
            )}
            {chartForecasts.length > 0 && (
              <Line type="monotone" dataKey="forecast" stroke={FORECAST_COLOR} strokeWidth={2.5} strokeDasharray="6 4" dot={{ r: 3 }} />
            )}
            <ReferenceLine y={avgPrice} stroke="#f59e0b" strokeDasharray="3 3" label={{ value: `${t('chart_mean', language)} ${currency(language)}${avgPrice}`, fill: '#f59e0b', fontSize: 10 }} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400 flex items-center justify-between gap-3 font-sinhala">
        <div>
          <span className="block">* {t('chart_footnote', language)}</span>
          {forecast && <span className="block mt-1">* {t('forecast_note', language)}</span>}
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="px-3 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 font-bold rounded-lg"
          >
            {t('close', language)}
          </button>
        )}
      </div>

    </div>
  );
};
