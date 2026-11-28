'use server';

import { and, eq, inArray } from 'drizzle-orm';
import { refresh } from 'next/cache';

import { database } from '@/db/database';
import { gifts } from '@/db/schema';
import { getGiftValuesFromFormData } from '@/gifts/utils/getGiftValuesFromFormData';
import { getCurrentUserOrThrow } from '@/users/queries/getCurrentUserOrThrow';
import { selectWishlistIdsOwnedBy } from '@/wishlists/queries/selectWishlistIdsOwnedBy';

export async function updateGift(giftId: number, formData: FormData) {
  const currentUser = await getCurrentUserOrThrow();
  await database
    .update(gifts)
    .set(getGiftValuesFromFormData(formData))
    .where(
      and(
        eq(gifts.id, giftId),
        inArray(gifts.wishlistId, selectWishlistIdsOwnedBy(currentUser.id))
      )
    );
  refresh();
}
