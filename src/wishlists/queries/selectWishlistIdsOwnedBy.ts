import { eq } from 'drizzle-orm';

import { database } from '@/db/database';
import { wishlists } from '@/db/schema';

export function selectWishlistIdsOwnedBy(userId: number) {
  return database
    .select({ id: wishlists.id })
    .from(wishlists)
    .where(eq(wishlists.ownerId, userId));
}
