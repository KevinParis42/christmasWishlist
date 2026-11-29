import type { GiftListDisplay } from '@/frontend/wishlists/WishlistPageLoader/types';

export const GIFT_SORTS = [
  'price-ascending',
  'price-descending',
  'oldest',
  'newest',
] as const;

export const GIFT_VIEWS = ['grid', 'list'] as const;

export const DEFAULT_GIFT_LIST_DISPLAY: GiftListDisplay = {
  sort: 'price-ascending',
  view: 'grid',
};
