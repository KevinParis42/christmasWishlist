'use server';

import { and, eq, isNull, notInArray } from 'drizzle-orm';
import { refresh } from 'next/cache';

import { database } from '@/db/database';
import { gifts } from '@/db/schema';
import { getCurrentUserOrThrow } from '@/users/queries/getCurrentUserOrThrow';
import { selectWishlistIdsOwnedBy } from '@/wishlists/queries/selectWishlistIdsOwnedBy';

export async function markGiftPurchased(giftId: number) {
  const currentUser = await getCurrentUserOrThrow();
  await database
    .update(gifts)
    .set({ purchasedById: currentUser.id })
    .where(
      and(
        eq(gifts.id, giftId),
        isNull(gifts.purchasedById),
        notInArray(gifts.wishlistId, selectWishlistIdsOwnedBy(currentUser.id))
      )
    );
  refresh();
}
