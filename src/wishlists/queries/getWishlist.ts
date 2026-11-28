import { eq } from 'drizzle-orm';

import { database } from '@/db/database';
import { wishlists } from '@/db/schema';
import type { Wishlist } from '@/wishlists/types';

export async function getWishlist(
  wishlistId: number
): Promise<Wishlist | null> {
  const [wishlist] = await database
    .select({
      id: wishlists.id,
      ownerId: wishlists.ownerId,
      title: wishlists.title,
    })
    .from(wishlists)
    .where(eq(wishlists.id, wishlistId));
  return wishlist ?? null;
}
