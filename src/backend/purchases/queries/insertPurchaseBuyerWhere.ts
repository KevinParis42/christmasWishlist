import { and, eq, type SQL, sql } from 'drizzle-orm';

import { database } from '@/backend/db/database';
import { purchaseBuyers } from '@/backend/db/schema/purchaseBuyers';
import { purchases } from '@/backend/db/schema/purchases';

export function insertPurchaseBuyerWhere(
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
