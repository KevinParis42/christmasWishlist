import { eq, notExists } from 'drizzle-orm';

import { database } from '@/backend/db/database';
import { purchaseBuyers } from '@/backend/db/schema/purchaseBuyers';

export function hasNoPurchaseBuyer(giftId: number) {
  return notExists(
    database
      .select({ giftId: purchaseBuyers.giftId })
      .from(purchaseBuyers)
      .where(eq(purchaseBuyers.giftId, giftId))
  );
}
