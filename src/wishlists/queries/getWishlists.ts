import { asc } from 'drizzle-orm';

import { database } from '@/db/database';
import { wishlists } from '@/db/schema';
import type { Wishlist } from '@/wishlists/types';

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
