import type { GiftSort } from '@/gifts/types';
import type { GIFT_VIEWS } from '@/wishlists/page/constants';

export type GiftView = (typeof GIFT_VIEWS)[number];

export type GiftListDisplay = { sort: GiftSort; view: GiftView };
