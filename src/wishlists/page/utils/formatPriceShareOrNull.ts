import type { Currency } from '@/gifts/types';
import { formatPrice } from '@/gifts/utils/formatPrice';
import type { Language } from '@/i18n/types';

export function formatPriceShareOrNull(
  price: number | null,
  currency: Currency,
  buyerCount: number,
  language: Language
) {
  if (price === null || !Number.isInteger(buyerCount) || buyerCount < 1) {
    return null;
  }
  return formatPrice(
    Math.round(Math.round(price * 100) / buyerCount) / 100,
    currency,
    language
  );
}
