import { eq } from 'drizzle-orm';

import { database } from '@/backend/db/database';
import { wishlists } from '@/backend/db/schema/wishlists';
import type { Wishlist } from '@/shared/wishlists/types';

export async function get(wishlistId: number): Promise<Wishlist | null> {
  const [wishlist] = await database
    .select({
      groupId: wishlists.groupId,
      id: wishlists.id,
      ownerId: wishlists.ownerId,
      title: wishlists.title,
    })
    .from(wishlists)
    .where(eq(wishlists.id, wishlistId));
  return wishlist ?? null;
}
