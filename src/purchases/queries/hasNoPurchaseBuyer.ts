import { eq, notExists } from 'drizzle-orm';

import { database } from '@/db/database';
import { purchaseBuyers } from '@/db/schema';

export function hasNoPurchaseBuyer(giftId: number) {
  return notExists(
    database
      .select({ giftId: purchaseBuyers.giftId })
      .from(purchaseBuyers)
      .where(eq(purchaseBuyers.giftId, giftId))
  );
}
