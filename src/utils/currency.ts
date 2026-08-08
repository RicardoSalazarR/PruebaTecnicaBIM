import { CURRENCY_CODE, CURRENCY_LOCALE } from '@/config/env';

type FormatOptions = {
  locale?: string;
  currency?: string;
};

export function formatCurrency(
  value: number,
  { locale = CURRENCY_LOCALE, currency = CURRENCY_CODE }: FormatOptions = {},
): string {
  if (!Number.isFinite(value)) {
    return '—';
  }

  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  } catch {
    return formatFallback(value, currency);
  }
}

const DECIMALS = 2;
const THOUSANDS_GROUP = /\B(?=(\d{3})+(?!\d))/g;

function formatFallback(value: number, currency: string): string {
  const [whole, decimals] = Math.abs(value).toFixed(DECIMALS).split('.');
  const grouped = whole.replace(THOUSANDS_GROUP, ',');
  const sign = value < 0 ? '-' : '';

  return `${sign}${currency} ${grouped}.${decimals}`;
}
