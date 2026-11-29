import { asc } from 'drizzle-orm';

import { database } from '@/backend/db/database';
import { wishlists } from '@/backend/db/schema/wishlists';
import type { Wishlist } from '@/shared/wishlists/types';

export function getWishlists(): Promise<Wishlist[]> {
  return database
    .select({
      id: wishlists.id,
      ownerId: wishlists.ownerId,
      title: wishlists.title,
    })
    .from(wishlists)
    .orderBy(asc(wishlists.createdAt));
}
