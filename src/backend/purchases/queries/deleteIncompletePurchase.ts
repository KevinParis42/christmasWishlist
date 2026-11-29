import { and, eq, lt } from 'drizzle-orm';

import { database } from '@/backend/db/database';
import { purchases } from '@/backend/db/schema/purchases';
import { countPurchaseBuyers } from '@/backend/purchases/queries/countPurchaseBuyers';

export function deleteIncompletePurchase(giftId: number) {
  return database
    .delete(purchases)
    .where(
      and(
        eq(purchases.giftId, giftId),
        lt(countPurchaseBuyers(), purchases.requiredBuyerCount)
      )
    );
}
