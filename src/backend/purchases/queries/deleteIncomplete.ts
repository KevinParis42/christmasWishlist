import { and, eq, lt } from 'drizzle-orm';

import { database } from '@/backend/db/database';
import { purchases } from '@/backend/db/schema/purchases';
import { countBuyers } from '@/backend/purchases/queries/countBuyers';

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
