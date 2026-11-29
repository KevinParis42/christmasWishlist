'use client';

import { useSearchParams } from 'next/navigation';

import { GIFT_SORTS } from '@/frontend/gifts/constants';
import {
  DEFAULT_GIFT_LIST_DISPLAY,
  GIFT_VIEWS,
} from '@/frontend/wishlists/page/constants';
import type { GiftListDisplay } from '@/frontend/wishlists/page/types';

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
