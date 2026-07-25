// Formatting utilities for Sri Lanka Vegetable Price Web App

export function formatPrice(amount: number, language: string = 'si'): string {
  const formatted = amount.toFixed(2);
  if (language === 'en') {
    return `Rs. ${formatted}`;
  } else if (language === 'ta') {
    return `ரூ. ${formatted}`;
  }
  // Sinhala default
  return `රු. ${formatted}`;
}

export function formatPriceShort(amount: number): string {
  return `රු. ${Math.round(amount)}`;
}

export function formatPercentChange(change: number): string {
  const rounded = Math.round(change);
  return `${rounded > 0 ? '+' : ''}${rounded}%`;
}

export function getPercentChangeColor(change: number): string {
  if (change > 0) return 'text-amber-600 bg-amber-50';
  if (change < 0) return 'text-emerald-600 bg-emerald-50';
  return 'text-slate-600 bg-slate-50';
}

export function calculateChangePercentage(current: number, previous: number): {
  percent: number;
  formatted: string;
  isUp: boolean;
  isNeutral: boolean;
} {
  if (!previous || previous === 0) return { percent: 0, formatted: '0%', isUp: false, isNeutral: true };
  const diff = current - previous;
  const percent = Math.round((diff / previous) * 100);
  const isUp = percent > 0;
  const isNeutral = percent === 0;
  const formatted = `${isUp ? '+' : ''}${percent}%`;
  
  return { percent, formatted, isUp, isNeutral };
}

export function getTodaySinhalaDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const monthNames = [
    'ජනවාරි', 'පෙබරවාරි', 'මාර්තු', 'අප්‍රේල්', 'මැයි', 'ජූනි',
    'ජූලි', 'අගෝස්තු', 'සැප්තැම්බර්', 'ඔක්තෝබර්', 'නොවැම්බර්', 'දෙසැම්බර්'
  ];
  const month = monthNames[now.getMonth()];
  const day = now.getDate();
  
  return `${year} ${month} ${day}`;
}
