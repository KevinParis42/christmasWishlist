'use server';

import { and, eq, lt } from 'drizzle-orm';
import { refresh } from 'next/cache';

import { database } from '@/db/database';
import { purchases } from '@/db/schema';
import { isGiftBuyableBy } from '@/gifts/queries/isGiftBuyableBy';
import { countPurchaseBuyers } from '@/purchases/queries/countPurchaseBuyers';
import { hasNoPurchaseBuyer } from '@/purchases/queries/hasNoPurchaseBuyer';
import { insertPurchaseBuyerWhere } from '@/purchases/queries/insertPurchaseBuyerWhere';
import { getCurrentUserOrThrow } from '@/users/queries/getCurrentUserOrThrow';

export async function buyGift(giftId: number) {
  const currentUser = await getCurrentUserOrThrow();
  if (!(await isGiftBuyableBy(giftId, currentUser.id))) {
    throw new Error('This gift cannot be bought by its owner');
  }

  await database.batch([
    // A group purchase still looking for people gives way to a solo buyer.
    database
      .delete(purchases)
      .where(
        and(
          eq(purchases.giftId, giftId),
          lt(countPurchaseBuyers(), purchases.requiredBuyerCount)
        )
      ),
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
