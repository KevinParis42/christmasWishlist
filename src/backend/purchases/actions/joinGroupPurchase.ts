'use server';

import { and, gt, lt } from 'drizzle-orm';
import { refresh } from 'next/cache';

import { purchases } from '@/backend/db/schema/purchases';
import { isGiftBuyableBy } from '@/backend/gifts/queries/isGiftBuyableBy';
import { countPurchaseBuyers } from '@/backend/purchases/queries/countPurchaseBuyers';
import { insertPurchaseBuyerWhere } from '@/backend/purchases/queries/insertPurchaseBuyerWhere';
import { getCurrentUserOrThrow } from '@/backend/users/queries/getCurrentUserOrThrow';

export async function joinGroupPurchase(giftId: number) {
  const currentUser = await getCurrentUserOrThrow();
  if (!(await isGiftBuyableBy(giftId, currentUser.id))) {
    throw new Error('This gift cannot be bought by its owner');
  }

  await insertPurchaseBuyerWhere(
    giftId,
    currentUser.id,
    and(
      gt(purchases.requiredBuyerCount, 1),
      lt(countPurchaseBuyers(), purchases.requiredBuyerCount)
    )
  );
  refresh();
}
