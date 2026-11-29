import { asc, inArray } from 'drizzle-orm';

import { database } from '@/backend/db/database';
import { purchaseBuyers } from '@/backend/db/schema/purchaseBuyers';
import { purchases } from '@/backend/db/schema/purchases';
import type { Purchase } from '@/shared/purchases/types';

export async function getPurchasesByGiftIds(
  giftIds: number[]
): Promise<Purchase[]> {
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
