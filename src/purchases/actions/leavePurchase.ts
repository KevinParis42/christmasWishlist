'use server';

import { and, eq, inArray, lt, or } from 'drizzle-orm';
import { refresh } from 'next/cache';

import { database } from '@/db/database';
import { purchaseBuyers, purchases } from '@/db/schema';
import { countPurchaseBuyers } from '@/purchases/queries/countPurchaseBuyers';
import { hasNoPurchaseBuyer } from '@/purchases/queries/hasNoPurchaseBuyer';
import { getCurrentUserOrThrow } from '@/users/queries/getCurrentUserOrThrow';

export async function leavePurchase(giftId: number) {
  const currentUser = await getCurrentUserOrThrow();
  await database.batch([
    database.delete(purchaseBuyers).where(
      and(
        eq(purchaseBuyers.giftId, giftId),
        eq(purchaseBuyers.userId, currentUser.id),
        inArray(
          purchaseBuyers.giftId,
          database
            .select({ giftId: purchases.giftId })
            .from(purchases)
            .where(
              or(
                eq(purchases.requiredBuyerCount, 1),
                lt(countPurchaseBuyers(), purchases.requiredBuyerCount)
              )
            )
        )
      )
    ),
    database
      .delete(purchases)
      .where(and(eq(purchases.giftId, giftId), hasNoPurchaseBuyer(giftId))),
  ]);
  refresh();
}
