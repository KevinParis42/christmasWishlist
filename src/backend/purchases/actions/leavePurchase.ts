'use server';

import { and, eq, inArray, lt, or } from 'drizzle-orm';
import { refresh } from 'next/cache';

import { database } from '@/backend/db/database';
import { purchaseBuyers } from '@/backend/db/schema/purchaseBuyers';
import { purchases } from '@/backend/db/schema/purchases';
import { countPurchaseBuyers } from '@/backend/purchases/queries/countPurchaseBuyers';
import { hasNoPurchaseBuyer } from '@/backend/purchases/queries/hasNoPurchaseBuyer';
import { getCurrentUserOrThrow } from '@/backend/users/queries/getCurrentUserOrThrow';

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
