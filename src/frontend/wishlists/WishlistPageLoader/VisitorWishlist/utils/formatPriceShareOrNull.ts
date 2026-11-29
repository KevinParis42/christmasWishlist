import { formatPrice } from '@/frontend/wishlists/WishlistPageLoader/utils/formatPrice';
import type { Currency } from '@/shared/gifts/types';
import type { Language } from '@/shared/i18n/types';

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
