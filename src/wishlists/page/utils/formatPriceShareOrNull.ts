import { getPriceAmountOrNull } from '@/gifts/utils/getPriceAmountOrNull';
import type { Language } from '@/i18n/types';

const CURRENCY_CODES_BY_SYMBOL: Record<string, string> = {
  $: 'USD',
  '£': 'GBP',
  '€': 'EUR',
};

export function formatPriceShareOrNull(
  price: string | null,
  buyerCount: number,
  language: Language
) {
  const amount = getPriceAmountOrNull(price);
  if (amount === null || !Number.isInteger(buyerCount) || buyerCount < 1) {
    return null;
  }
  const currency = CURRENCY_CODES_BY_SYMBOL[price?.match(/[$£€]/)?.[0] ?? ''];
  return new Intl.NumberFormat(language, {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
    ...(currency && { currency, style: 'currency' }),
  }).format(Math.round(Math.round(amount * 100) / buyerCount) / 100);
}
