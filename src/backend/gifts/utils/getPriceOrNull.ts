import { MAXIMUM_GIFT_PRICE } from '@/shared/gifts/constants';

export function getPriceOrNull(value: FormDataEntryValue | null) {
  if (typeof value !== 'string' || value.trim() === '') {
    return null;
  }
  const price = Number(value);
  if (!Number.isFinite(price) || price < 0 || price > MAXIMUM_GIFT_PRICE) {
    return null;
  }
  return Math.round(price * 100) / 100;
}
