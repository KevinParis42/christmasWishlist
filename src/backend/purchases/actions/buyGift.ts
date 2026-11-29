'use server';

import { and, eq } from 'drizzle-orm';
import { refresh } from 'next/cache';

import { database } from '@/backend/db/database';
import { purchases } from '@/backend/db/schema/purchases';
import { isGiftBuyableBy } from '@/backend/gifts/queries/isGiftBuyableBy';
import { deleteIncompletePurchase } from '@/backend/purchases/queries/deleteIncompletePurchase';
import { hasNoPurchaseBuyer } from '@/backend/purchases/queries/hasNoPurchaseBuyer';
import { insertPurchaseBuyerWhere } from '@/backend/purchases/queries/insertPurchaseBuyerWhere';
import { getCurrentUserOrThrow } from '@/backend/users/queries/getCurrentUserOrThrow';

export async function buyGift(giftId: number) {
  const currentUser = await getCurrentUserOrThrow();
  if (!(await isGiftBuyableBy(giftId, currentUser.id))) {
    throw new Error('This gift cannot be bought by its owner');
  }

  await database.batch([
    deleteIncompletePurchase(giftId),
    database
      .insert(purchases)
      .values({ giftId, requiredBuyerCount: 1 })
      .onConflictDoNothing(),
    insertPurchaseBuyerWhere(
      giftId,
      currentUser.id,
      and(eq(purchases.requiredBuyerCount, 1), hasNoPurchaseBuyer(giftId))
    ),
  ]);
  refresh();
}
