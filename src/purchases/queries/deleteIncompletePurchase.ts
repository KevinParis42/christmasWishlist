import { and, eq, lt } from 'drizzle-orm';

import { database } from '@/db/database';
import { purchases } from '@/db/schema';
import { countPurchaseBuyers } from '@/purchases/queries/countPurchaseBuyers';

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
