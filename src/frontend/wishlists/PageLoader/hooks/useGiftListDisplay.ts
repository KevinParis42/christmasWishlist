'use client';

import { useSearchParams } from 'next/navigation';

import {
  DEFAULT_GIFT_LIST_DISPLAY,
  GIFT_SORTS,
  GIFT_VIEWS,
} from '@/frontend/wishlists/PageLoader/constants';
import type { GiftListDisplay } from '@/frontend/wishlists/PageLoader/types';

export function useGiftListDisplay(): GiftListDisplay {
  const searchParams = useSearchParams();

  return {
    sort:
      GIFT_SORTS.find((sort) => sort === searchParams.get('sort')) ??
      DEFAULT_GIFT_LIST_DISPLAY.sort,
    view:
      GIFT_VIEWS.find((view) => view === searchParams.get('view')) ??
      DEFAULT_GIFT_LIST_DISPLAY.view,
  };
}
