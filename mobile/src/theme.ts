// Tailwind palette used by the web app (tailwind.config.js overrides emerald with these greens)
export const colors = {
  emerald: {
    50: '#f0fdf4', 100: '#dcfce7', 200: '#bbf7d0', 300: '#86efac', 400: '#4ade80',
    500: '#22c55e', 600: '#16a34a', 700: '#15803d', 800: '#166534', 900: '#14532d', 950: '#052e16',
  },
  amber: {
    50: '#fffbeb', 100: '#fef3c7', 200: '#fde68a', 300: '#fcd34d', 400: '#fbbf24',
    500: '#f59e0b', 600: '#d97706', 700: '#b45309', 800: '#92400e', 900: '#78350f', 950: '#451a03',
  },
  slate: {
    50: '#f8fafc', 100: '#f1f5f9', 200: '#e2e8f0', 300: '#cbd5e1', 400: '#94a3b8',
    500: '#64748b', 600: '#475569', 700: '#334155', 800: '#1e293b', 900: '#0f172a', 950: '#020617',
  },
  sky: { 50: '#f0f9ff', 100: '#e0f2fe', 200: '#bae6fd', 600: '#0284c7', 800: '#075985' },
  red: { 400: '#f87171', 600: '#dc2626' },
  white: '#ffffff',
  chart: '#10b981',
  forecast: '#0284c7',
};

// Adds alpha to a #rrggbb colour, like Tailwind's `bg-emerald-900/60`
export const alpha = (hex: string, opacity: number) =>
  `${hex}${Math.round(opacity * 255).toString(16).padStart(2, '0')}`;

export type FontWeight = 'regular' | 'medium' | 'semibold' | 'bold' | 'extrabold' | 'black';

// Noto Sans Sinhala families loaded in App.tsx (custom fonts pick weight by family, not fontWeight)
export const sinhalaFont: Record<FontWeight, string> = {
  regular: 'NotoSansSinhala_400Regular',
  medium: 'NotoSansSinhala_500Medium',
  semibold: 'NotoSansSinhala_600SemiBold',
  bold: 'NotoSansSinhala_700Bold',
  extrabold: 'NotoSansSinhala_800ExtraBold',
  black: 'NotoSansSinhala_900Black',
};

export const systemWeight: Record<FontWeight, '400' | '500' | '600' | '700' | '800' | '900'> = {
  regular: '400', medium: '500', semibold: '600', bold: '700', extrabold: '800', black: '900',
};

export const shadow = {
  sm: { shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 2, shadowOffset: { width: 0, height: 1 }, elevation: 1 },
  md: { shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 6, shadowOffset: { width: 0, height: 3 }, elevation: 3 },
  xl: { shadowColor: '#000', shadowOpacity: 0.12, shadowRadius: 14, shadowOffset: { width: 0, height: 8 }, elevation: 6 },
};
