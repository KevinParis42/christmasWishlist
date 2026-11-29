'use server';

import { refresh } from 'next/cache';

import { database } from '@/backend/db/database';
import { gifts } from '@/backend/db/schema/gifts';
import { getGiftValuesFromFormData } from '@/backend/gifts/utils/getGiftValuesFromFormData';
import { getCurrentUserOrThrow } from '@/backend/users/queries/getCurrentUserOrThrow';
import { isWishlistOwnedBy } from '@/backend/wishlists/queries/isWishlistOwnedBy';

export async function addGift(wishlistId: number, formData: FormData) {
  const currentUser = await getCurrentUserOrThrow();
  const giftValues = getGiftValuesFromFormData(formData);
  if (!(await isWishlistOwnedBy(wishlistId, currentUser.id))) {
    throw new Error('Only the owner can add gifts to this wishlist');
  }

  await database.insert(gifts).values({ ...giftValues, wishlistId });
  refresh();
}
