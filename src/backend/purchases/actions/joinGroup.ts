'use server';

import { and, gt, lt } from 'drizzle-orm';
import { refresh } from 'next/cache';

import { purchases } from '@/backend/db/schema/purchases';
import { isBuyableBy } from '@/backend/gifts/queries/isBuyableBy';
import { countBuyers } from '@/backend/purchases/queries/countBuyers';
import { insertBuyerWhere } from '@/backend/purchases/queries/insertBuyerWhere';
import { getCurrentOrThrow } from '@/backend/users/queries/getCurrentOrThrow';

export async function joinGroup(giftId: number) {
  const currentUser = await getCurrentOrThrow();
  if (!(await isBuyableBy(giftId, currentUser.id))) {
    throw new Error('Only the other members of the group can buy this gift');
  }

  await insertBuyerWhere(
    giftId,
    currentUser.id,
    and(
      gt(purchases.requiredBuyerCount, 1),
      lt(countBuyers(), purchases.requiredBuyerCount)
    )
  );
  refresh();
}
