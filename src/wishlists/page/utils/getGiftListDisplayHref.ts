import type { GiftListDisplay } from '@/wishlists/page/types';

export function getGiftListDisplayHref({ sort, view }: GiftListDisplay) {
  const searchParams = new URLSearchParams([
    ...(view === 'list' ? [] : [['view', view]]),
    ...(sort === 'oldest' ? [] : [['sort', sort]]),
  ]);
  return `?${searchParams}`;
}
