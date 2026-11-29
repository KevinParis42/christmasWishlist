import type { GiftListDisplay } from '@/frontend/wishlists/page/types';

export const GIFT_VIEWS = ['grid', 'list'] as const;

export const DEFAULT_GIFT_LIST_DISPLAY: GiftListDisplay = {
  sort: 'price-ascending',
  view: 'grid',
};
