import { and, eq, inArray } from 'drizzle-orm';

import { database } from '@/backend/db/database';
import { gifts } from '@/backend/db/schema/gifts';
import { selectIdsBuyableBy } from '@/backend/wishlists/queries/selectIdsBuyableBy';

export async function isBuyableBy(giftId: number, userId: number) {
  const [buyableGift] = await database
    .select({ id: gifts.id })
    .from(gifts)
    .where(
      and(
        eq(gifts.id, giftId),
        inArray(gifts.wishlistId, selectIdsBuyableBy(userId))
      )
    );
  return Boolean(buyableGift);
}
