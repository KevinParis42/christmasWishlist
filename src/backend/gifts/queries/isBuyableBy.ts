import { and, eq, notInArray } from 'drizzle-orm';

import { database } from '@/backend/db/database';
import { gifts } from '@/backend/db/schema/gifts';
import { selectIdsOwnedBy } from '@/backend/wishlists/queries/selectIdsOwnedBy';

export async function isBuyableBy(giftId: number, userId: number) {
  const [buyableGift] = await database
    .select({ id: gifts.id })
    .from(gifts)
    .where(
      and(
        eq(gifts.id, giftId),
        notInArray(gifts.wishlistId, selectIdsOwnedBy(userId))
      )
    );
  return Boolean(buyableGift);
}
