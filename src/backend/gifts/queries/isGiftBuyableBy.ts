import { and, eq, notInArray } from 'drizzle-orm';

import { database } from '@/backend/db/database';
import { gifts } from '@/backend/db/schema/gifts';
import { selectWishlistIdsOwnedBy } from '@/backend/wishlists/queries/selectWishlistIdsOwnedBy';

export async function isGiftBuyableBy(giftId: number, userId: number) {
  const [buyableGift] = await database
    .select({ id: gifts.id })
    .from(gifts)
    .where(
      and(
        eq(gifts.id, giftId),
        notInArray(gifts.wishlistId, selectWishlistIdsOwnedBy(userId))
      )
    );
  return Boolean(buyableGift);
}
