import { asc, inArray } from 'drizzle-orm';

import { database } from '@/db/database';
import { gifts } from '@/db/schema';
import type { Gift } from '@/gifts/types';

// Never select purchasedById here: list owners receive these gifts too.
export function getGiftsByWishlistIds(wishlistIds: number[]): Promise<Gift[]> {
  return database
    .select({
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
