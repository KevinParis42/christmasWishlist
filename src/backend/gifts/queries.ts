import { and, asc, eq, inArray } from 'drizzle-orm';

import { database } from '@/backend/db/database';
import { gifts } from '@/backend/db/schema/gifts';
import { selectIdsBuyableBy } from '@/backend/wishlists/queries';
import type { Gift } from '@/shared/gifts/types';

export function getByWishlistIds(wishlistIds: number[]): Promise<Gift[]> {
  return database
    .select({
      currency: gifts.currency,
      id: gifts.id,
      imageUrl: gifts.imageUrl,
      note: gifts.note,
      price: gifts.price,
      title: gifts.title,
      url: gifts.url,
      wishlistId: gifts.wishlistId,
    })
    .from(gifts)
    .where(inArray(gifts.wishlistId, wishlistIds))
    .orderBy(asc(gifts.createdAt), asc(gifts.id));
}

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
