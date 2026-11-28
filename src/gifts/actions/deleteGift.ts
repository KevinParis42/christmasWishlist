'use server';

import { and, eq, inArray } from 'drizzle-orm';
import { refresh } from 'next/cache';

import { database } from '@/db/database';
import { gifts, wishlists } from '@/db/schema';
import { getCurrentUserOrThrow } from '@/users/queries/getCurrentUserOrThrow';

export async function deleteGift(giftId: number) {
  const currentUser = await getCurrentUserOrThrow();
  await database
    .delete(gifts)
    .where(
      and(
        eq(gifts.id, giftId),
        inArray(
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
