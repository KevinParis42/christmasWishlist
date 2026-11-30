import {
  and,
  asc,
  eq,
  inArray,
  lt,
  notExists,
  type SQL,
  sql,
} from 'drizzle-orm';

import { database } from '@/backend/db/database';
import { purchaseBuyers } from '@/backend/db/schema/purchaseBuyers';
import { purchases } from '@/backend/db/schema/purchases';
import type { Purchase } from '@/shared/purchases/types';

export function countBuyers() {
  return sql<number>`(select count(*) from ${purchaseBuyers} where ${purchaseBuyers.giftId} = ${purchases.giftId})`;
}

export function deleteIncomplete(giftId: number) {
  return database
    .delete(purchases)
    .where(
      and(
        eq(purchases.giftId, giftId),
        lt(countBuyers(), purchases.requiredBuyerCount)
      )
    );
}

export async function getByGiftIds(giftIds: number[]): Promise<Purchase[]> {
  const [purchaseRows, buyerRows] = await Promise.all([
    database
      .select({
        giftId: purchases.giftId,
        requiredBuyerCount: purchases.requiredBuyerCount,
      })
      .from(purchases)
      .where(inArray(purchases.giftId, giftIds)),
    database
      .select({ giftId: purchaseBuyers.giftId, userId: purchaseBuyers.userId })
      .from(purchaseBuyers)
      .where(inArray(purchaseBuyers.giftId, giftIds))
      .orderBy(asc(purchaseBuyers.joinedAt)),
  ]);
  return purchaseRows.map((purchase) => ({
    ...purchase,
    buyerIds: buyerRows
      .filter((buyer) => buyer.giftId === purchase.giftId)
      .map((buyer) => buyer.userId),
  }));
}

export function hasNoBuyer(giftId: number) {
  return notExists(
    database
      .select({ giftId: purchaseBuyers.giftId })
      .from(purchaseBuyers)
      .where(eq(purchaseBuyers.giftId, giftId))
  );
}

export function insertBuyerWhere(
  giftId: number,
  userId: number,
  condition: SQL | undefined
) {
  return database
    .insert(purchaseBuyers)
    .select((queryBuilder) =>
      queryBuilder
        .select({
          giftId: purchases.giftId,
          joinedAt: sql`now()`.as('joined_at'),
          userId: sql`${userId}`.as('user_id'),
        })
        .from(purchases)
        .where(and(eq(purchases.giftId, giftId), condition))
    )
    .onConflictDoNothing();
}
