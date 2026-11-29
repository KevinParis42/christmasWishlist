import type {
  GIFT_SORTS,
  GIFT_VIEWS,
} from '@/frontend/wishlists/WishlistPageLoader/constants';

export type GiftSort = (typeof GIFT_SORTS)[number];

export type GiftView = (typeof GIFT_VIEWS)[number];

export type GiftListDisplay = { sort: GiftSort; view: GiftView };
