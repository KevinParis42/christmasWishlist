import type { Gift, GiftSort } from '@/gifts/types';
import { getPriceAmountOrNull } from '@/gifts/utils/getPriceAmountOrNull';

export function sortGifts(gifts: Gift[], sort: GiftSort) {
  if (sort === 'oldest') {
    return gifts;
  }
  if (sort === 'newest') {
    return gifts.toReversed();
  }
  const direction = sort === 'price-ascending' ? 1 : -1;
  return gifts.toSorted((first, second) => {
    const firstAmount = getPriceAmountOrNull(first.price);
    const secondAmount = getPriceAmountOrNull(second.price);
    if (firstAmount === null || secondAmount === null) {
      return Number(firstAmount === null) - Number(secondAmount === null);
    }
    return (firstAmount - secondAmount) * direction;
  });
}
