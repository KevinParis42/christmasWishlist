import type { GiftSort } from '@/frontend/wishlists/WishlistPageLoader/types';
import type { Gift } from '@/shared/gifts/types';

export function sortGifts(gifts: Gift[], sort: GiftSort) {
  if (sort === 'oldest') {
    return gifts;
  }
  if (sort === 'newest') {
    return gifts.toReversed();
  }
  const direction = sort === 'price-ascending' ? 1 : -1;
  return gifts.toSorted((first, second) => {
    if (first.price === null || second.price === null) {
      return Number(first.price === null) - Number(second.price === null);
    }
    return (first.price - second.price) * direction;
  });
}
