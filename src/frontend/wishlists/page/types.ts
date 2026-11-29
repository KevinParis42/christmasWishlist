import type { GiftSort } from '@/frontend/gifts/types';
import type { GIFT_VIEWS } from '@/frontend/wishlists/page/constants';

export type GiftView = (typeof GIFT_VIEWS)[number];

export type GiftListDisplay = { sort: GiftSort; view: GiftView };
