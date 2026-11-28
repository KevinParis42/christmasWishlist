'use client';

import { useSearchParams } from 'next/navigation';

import { GIFT_SORTS } from '@/gifts/constants';
import { GIFT_VIEWS } from '@/wishlists/page/constants';
import type { GiftListDisplay } from '@/wishlists/page/types';

export function useGiftListDisplay(): GiftListDisplay {
  const searchParams = useSearchParams();

  return {
    sort:
      GIFT_SORTS.find((sort) => sort === searchParams.get('sort')) ?? 'oldest',
    view:
      GIFT_VIEWS.find((view) => view === searchParams.get('view')) ?? 'list',
  };
}
