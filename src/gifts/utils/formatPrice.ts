import type { Currency } from '@/gifts/types';
import type { Language } from '@/i18n/types';

export function formatPrice(
  price: number,
  currency: Currency,
  language: Language
) {
  return new Intl.NumberFormat(language, {
    currency,
    style: 'currency',
  }).format(price);
}
