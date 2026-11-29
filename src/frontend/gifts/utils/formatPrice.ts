import type { Currency } from '@/shared/gifts/types';
import type { Language } from '@/shared/i18n/types';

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
