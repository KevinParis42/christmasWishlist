'use server';

import { and, eq, inArray } from 'drizzle-orm';
import { refresh } from 'next/cache';

import { database } from '@/db/database';
import { gifts } from '@/db/schema';
import { getCurrentUserOrThrow } from '@/users/queries/getCurrentUserOrThrow';
import { selectWishlistIdsOwnedBy } from '@/wishlists/queries/selectWishlistIdsOwnedBy';

export async function deleteGift(giftId: number) {
  const currentUser = await getCurrentUserOrThrow();
  await database
    .delete(gifts)
    .where(
      and(
        eq(gifts.id, giftId),
        inArray(gifts.wishlistId, selectWishlistIdsOwnedBy(currentUser.id))
      )
    );
  refresh();
}
