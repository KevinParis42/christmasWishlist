import { and, eq, type SQL, sql } from 'drizzle-orm';

import { database } from '@/db/database';
import { purchaseBuyers, purchases } from '@/db/schema';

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
