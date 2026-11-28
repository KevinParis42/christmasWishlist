'use server';

import { and, eq, isNull, notInArray } from 'drizzle-orm';
import { refresh } from 'next/cache';

import { database } from '@/db/database';
import { gifts, wishlists } from '@/db/schema';
import { getCurrentUserOrThrow } from '@/users/queries/getCurrentUserOrThrow';

export async function markGiftPurchased(giftId: number) {
  const currentUser = await getCurrentUserOrThrow();
  await database
    .update(gifts)
    .set({ purchasedById: currentUser.id })
    .where(
      and(
        eq(gifts.id, giftId),
        isNull(gifts.purchasedById),
        notInArray(
          gifts.wishlistId,
          database
            .select({ id: wishlists.id })
            .from(wishlists)
            .where(eq(wishlists.ownerId, currentUser.id))
        )
      )
    );
  refresh();
}
