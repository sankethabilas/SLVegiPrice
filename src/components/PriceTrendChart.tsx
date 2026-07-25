import React, { useState } from 'react';
import { Vegetable, Language } from '../types';
import { formatPrice } from '../utils/formatters';
import { LineChart, Calendar, TrendingUp, TrendingDown, Info, X } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, ReferenceLine } from 'recharts';

interface PriceTrendChartProps {
  vegetable: Vegetable;
  language: Language;
  onClose?: () => void;
}

export const PriceTrendChart: React.FC<PriceTrendChartProps> = ({
  vegetable,
  language,
  onClose
}) => {
  const [timeRange, setTimeRange] = useState<'7d' | '30d'>('7d');

  // Calculate high, low, avg
  const prices = vegetable.history.map(h => h.price);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const avgPrice = Math.round(prices.reduce((a, b) => a + b, 0) / prices.length);
  const firstPrice = prices[0];
  const latestPrice = prices[prices.length - 1];
  const overallDiff = latestPrice - firstPrice;

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800 mb-8 relative">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4 mb-6">
        <div className="flex items-center gap-3">
          <img
            src={vegetable.image}
            alt={vegetable.name_si}
            className="w-14 h-14 rounded-2xl object-cover border-2 border-emerald-500 shadow-md"
          />
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white font-sinhala">
                {vegetable.name_si} ({vegetable.name_en}) - මිල ප්‍රවණතාවය
              </h3>
              {onClose && (
                <button onClick={onClose} className="text-slate-400 hover:text-slate-600 sm:hidden">
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-sinhala">
              පසුගිය දිනවල දෛනික සාමාන්‍ය තොග මිල වෙනස්වීම් විශ්ලේෂණය
            </p>
          </div>
        </div>

        {/* Time Selector Pills */}
        <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-700">
          <Calendar className="w-4 h-4 text-emerald-600 dark:text-emerald-400 ml-1" />
          <button
            onClick={() => setTimeRange('7d')}
            className={`px-3 py-1 text-xs font-bold rounded-xl transition-all ${
              timeRange === '7d'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
            }`}
          >
            දින 7 (Last 7 Days)
          </button>
          <button
            onClick={() => setTimeRange('30d')}
            className={`px-3 py-1 text-xs font-bold rounded-xl transition-all ${
              timeRange === '30d'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
            }`}
          >
            දින 30 (Last 30 Days)
          </button>
        </div>
      </div>

      {/* Stats Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6 font-sinhala">
        <div className="bg-slate-50 dark:bg-slate-800/80 p-3 rounded-2xl border border-slate-200/80 dark:border-slate-700">
          <span className="text-[11px] text-slate-500 dark:text-slate-400 block">අද සජීවී මිල:</span>
          <span className="text-base font-extrabold text-emerald-700 dark:text-emerald-400 font-sans">
            {formatPrice(latestPrice, language)}
          </span>
        </div>

        <div className="bg-slate-50 dark:bg-slate-800/80 p-3 rounded-2xl border border-slate-200/80 dark:border-slate-700">
          <span className="text-[11px] text-slate-500 dark:text-slate-400 block">අවම මිල (Low):</span>
          <span className="text-base font-bold text-slate-800 dark:text-slate-100 font-sans">
            රු. {minPrice}
          </span>
        </div>

        <div className="bg-slate-50 dark:bg-slate-800/80 p-3 rounded-2xl border border-slate-200/80 dark:border-slate-700">
          <span className="text-[11px] text-slate-500 dark:text-slate-400 block">උපරිම මිල (High):</span>
          <span className="text-base font-bold text-slate-800 dark:text-slate-100 font-sans">
            රු. {maxPrice}
          </span>
        </div>

        <div className="bg-slate-50 dark:bg-slate-800/80 p-3 rounded-2xl border border-slate-200/80 dark:border-slate-700">
          <span className="text-[11px] text-slate-500 dark:text-slate-400 block">මස සාමාන්‍යය:</span>
          <span className="text-base font-bold text-slate-800 dark:text-slate-100 font-sans">
            රු. {avgPrice}
          </span>
        </div>
      </div>

      {/* Chart Canvas */}
      <div className="h-64 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={vegetable.history} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0.0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis 
              dataKey="date_si" 
              tick={{ fontSize: 11, fill: '#64748b' }}
              tickLine={false}
              axisLine={false}
            />
            <YAxis 
              domain={['auto', 'auto']}
              tick={{ fontSize: 11, fill: '#64748b' }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(val) => `රු.${val}`}
            />
            <Tooltip
              content={({ active, payload, label }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="bg-slate-900 text-white p-3 rounded-xl shadow-xl text-xs font-sinhala border border-slate-700">
                      <div className="text-emerald-400 font-bold mb-1">{label}</div>
                      <div>සාමාන්‍ය මිල: <strong className="text-white">රු. {payload[0].value} / kg</strong></div>
                    </div>
                  );
                }
                return null;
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
            <ReferenceLine y={avgPrice} stroke="#f59e0b" strokeDasharray="3 3" label={{ value: `මධ්‍යන්‍යය: රු.${avgPrice}`, fill: '#f59e0b', fontSize: 10 }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400 flex items-center justify-between font-sinhala">
        <span>* HARTI සහ කෘෂිකර්ම දෙපාර්තමේන්තුවේ දෛනික තොග මිල වාර්තා ඇසුරිනි.</span>
        {onClose && (
          <button
            onClick={onClose}
            className="px-3 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 font-bold rounded-lg"
          >
            වසා දමන්න
          </button>
        )}
      </div>

    </div>
  );
};
