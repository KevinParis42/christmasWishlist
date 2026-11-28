'use server';

import { refresh } from 'next/cache';

import { database } from '@/db/database';
import { gifts } from '@/db/schema';
import { getGiftValuesFromFormData } from '@/gifts/utils/getGiftValuesFromFormData';
import { getCurrentUserOrThrow } from '@/users/queries/getCurrentUserOrThrow';
import { isWishlistOwnedBy } from '@/wishlists/queries/isWishlistOwnedBy';

export async function addGift(wishlistId: number, formData: FormData) {
  const currentUser = await getCurrentUserOrThrow();
  const giftValues = getGiftValuesFromFormData(formData);
  if (!(await isWishlistOwnedBy(wishlistId, currentUser.id))) {
    throw new Error('Only the owner can add gifts to this wishlist');
  }

  await database.insert(gifts).values({ ...giftValues, wishlistId });
  refresh();
}
