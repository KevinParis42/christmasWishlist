import { and, asc, eq, inArray, ne } from 'drizzle-orm';

import { database } from '@/backend/db/database';
import { wishlists } from '@/backend/db/schema/wishlists';
import { selectIdsByMemberId } from '@/backend/groups/queries';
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

export async function isOwnedBy(wishlistId: number, userId: number) {
  const [ownedWishlist] = await database
    .select({ id: wishlists.id })
    .from(wishlists)
    .where(and(eq(wishlists.id, wishlistId), eq(wishlists.ownerId, userId)));
  return Boolean(ownedWishlist);
}

export function selectIdsBuyableBy(userId: number) {
  return database
    .select({ id: wishlists.id })
    .from(wishlists)
    .where(
      and(
        inArray(wishlists.groupId, selectIdsByMemberId(userId)),
        ne(wishlists.ownerId, userId)
      )
    );
}

export function selectIdsOwnedBy(userId: number) {
  return database
    .select({ id: wishlists.id })
    .from(wishlists)
    .where(eq(wishlists.ownerId, userId));
}
