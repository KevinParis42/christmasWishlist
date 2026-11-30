import { asc, eq } from 'drizzle-orm';

import { database } from '@/backend/db/database';
import { wishlists } from '@/backend/db/schema/wishlists';
import type { Wishlist } from '@/shared/wishlists/types';

export function getByGroupId(groupId: number): Promise<Wishlist[]> {
  return database
    .select({
      groupId: wishlists.groupId,
      id: wishlists.id,
      ownerId: wishlists.ownerId,
      title: wishlists.title,
    })
    .from(wishlists)
    .where(eq(wishlists.groupId, groupId))
    .orderBy(asc(wishlists.createdAt));
}
