import { asc, inArray } from 'drizzle-orm';

import { database } from '@/backend/db/database';
import { gifts } from '@/backend/db/schema/gifts';
import type { Gift } from '@/shared/gifts/types';

export function getGiftsByWishlistIds(wishlistIds: number[]): Promise<Gift[]> {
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
