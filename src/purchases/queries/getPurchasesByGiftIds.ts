import { asc, inArray } from 'drizzle-orm';

import { database } from '@/db/database';
import { purchaseBuyers, purchases } from '@/db/schema';
import type { Purchase } from '@/purchases/types';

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
