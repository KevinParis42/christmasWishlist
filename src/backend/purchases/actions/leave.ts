'use server';

import { and, eq, inArray, lt, or } from 'drizzle-orm';
import { refresh } from 'next/cache';

import { database } from '@/backend/db/database';
import { purchaseBuyers } from '@/backend/db/schema/purchaseBuyers';
import { purchases } from '@/backend/db/schema/purchases';
import { countBuyers } from '@/backend/purchases/queries/countBuyers';
import { hasNoBuyer } from '@/backend/purchases/queries/hasNoBuyer';
import { getCurrentOrThrow } from '@/backend/users/queries/getCurrentOrThrow';

export async function leave(giftId: number) {
  const currentUser = await getCurrentOrThrow();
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
                lt(countBuyers(), purchases.requiredBuyerCount)
              )
            )
        )
      )
    ),
    database
      .delete(purchases)
      .where(and(eq(purchases.giftId, giftId), hasNoBuyer(giftId))),
  ]);
  refresh();
}
