'use server';

import { and, eq, inArray } from 'drizzle-orm';
import { refresh } from 'next/cache';

import { database } from '@/backend/db/database';
import { gifts } from '@/backend/db/schema/gifts';
import { getCurrentOrThrow } from '@/backend/users/queries/getCurrentOrThrow';
import { selectIdsOwnedBy } from '@/backend/wishlists/queries/selectIdsOwnedBy';

export async function remove(giftId: number) {
  const currentUser = await getCurrentOrThrow();
  await database
    .delete(gifts)
    .where(
      and(
        eq(gifts.id, giftId),
        inArray(gifts.wishlistId, selectIdsOwnedBy(currentUser.id))
      )
    );
  refresh();
}
