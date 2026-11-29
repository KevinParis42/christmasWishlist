import { and, eq } from 'drizzle-orm';

import { database } from '@/backend/db/database';
import { wishlists } from '@/backend/db/schema/wishlists';

export async function isWishlistOwnedBy(wishlistId: number, userId: number) {
  const [ownedWishlist] = await database
    .select({ id: wishlists.id })
    .from(wishlists)
    .where(and(eq(wishlists.id, wishlistId), eq(wishlists.ownerId, userId)));
  return Boolean(ownedWishlist);
}
