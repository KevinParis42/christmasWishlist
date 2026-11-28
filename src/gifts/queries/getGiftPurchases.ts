import { and, eq, isNotNull } from 'drizzle-orm';

import { database } from '@/db/database';
import { gifts } from '@/db/schema';
import type { GiftPurchase } from '@/gifts/types';

export async function getGiftPurchases(
  wishlistId: number
): Promise<GiftPurchase[]> {
  const purchasedGifts = await database
    .select({ giftId: gifts.id, purchasedById: gifts.purchasedById })
    .from(gifts)
    .where(
      and(eq(gifts.wishlistId, wishlistId), isNotNull(gifts.purchasedById))
    );
  return purchasedGifts.flatMap(({ giftId, purchasedById }) =>
    purchasedById === null ? [] : [{ giftId, purchasedById }]
  );
}
