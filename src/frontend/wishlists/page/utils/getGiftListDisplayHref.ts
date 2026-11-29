import { DEFAULT_GIFT_LIST_DISPLAY } from '@/frontend/wishlists/page/constants';
import type { GiftListDisplay } from '@/frontend/wishlists/page/types';

export function getGiftListDisplayHref({ sort, view }: GiftListDisplay) {
  const searchParams = new URLSearchParams([
    ...(view === DEFAULT_GIFT_LIST_DISPLAY.view ? [] : [['view', view]]),
    ...(sort === DEFAULT_GIFT_LIST_DISPLAY.sort ? [] : [['sort', sort]]),
  ]);
  return `?${searchParams}`;
}
