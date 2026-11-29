'use server';

import { and, eq, inArray } from 'drizzle-orm';
import { refresh } from 'next/cache';

import { database } from '@/backend/db/database';
import { gifts } from '@/backend/db/schema/gifts';
import { getGiftValuesFromFormData } from '@/backend/gifts/utils/getGiftValuesFromFormData';
import { getCurrentUserOrThrow } from '@/backend/users/queries/getCurrentUserOrThrow';
import { selectWishlistIdsOwnedBy } from '@/backend/wishlists/queries/selectWishlistIdsOwnedBy';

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
