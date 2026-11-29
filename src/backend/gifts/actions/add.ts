'use server';

import { refresh } from 'next/cache';

import { database } from '@/backend/db/database';
import { gifts } from '@/backend/db/schema/gifts';
import { getValuesFromFormData } from '@/backend/gifts/utils/getValuesFromFormData';
import { getCurrentOrThrow } from '@/backend/users/queries/getCurrentOrThrow';
import { isOwnedBy } from '@/backend/wishlists/queries/isOwnedBy';

export async function add(wishlistId: number, formData: FormData) {
  const currentUser = await getCurrentOrThrow();
  const giftValues = getValuesFromFormData(formData);
  if (!(await isOwnedBy(wishlistId, currentUser.id))) {
    throw new Error('Only the owner can add gifts to this wishlist');
  }

  await database.insert(gifts).values({ ...giftValues, wishlistId });
  refresh();
}
