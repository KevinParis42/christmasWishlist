'use server';

import { refresh } from 'next/cache';

import { database } from '@/db/database';
import { gifts } from '@/db/schema';
import {
  MAXIMUM_GIFT_NOTE_LENGTH,
  MAXIMUM_GIFT_PRICE_LENGTH,
  MAXIMUM_GIFT_TITLE_LENGTH,
} from '@/gifts/constants';
import { getHttpUrlOrNull } from '@/gifts/utils/getHttpUrlOrNull';
import { getCurrentUserOrThrow } from '@/users/queries/getCurrentUserOrThrow';
import { getTrimmedTextOrNull } from '@/utils/getTrimmedTextOrNull';
import { isWishlistOwnedBy } from '@/wishlists/queries/isWishlistOwnedBy';

export async function addGift(wishlistId: number, formData: FormData) {
  const currentUser = await getCurrentUserOrThrow();
  const title = getTrimmedTextOrNull(formData.get('title'));
  if (!title) {
    throw new Error('A gift needs a title');
  }
  if (!(await isWishlistOwnedBy(wishlistId, currentUser.id))) {
    throw new Error('Only the owner can add gifts to this wishlist');
  }

  await database.insert(gifts).values({
    imageUrl: getHttpUrlOrNull(getTrimmedTextOrNull(formData.get('imageUrl'))),
    note: getTrimmedTextOrNull(formData.get('note'))?.slice(
      0,
      MAXIMUM_GIFT_NOTE_LENGTH
    ),
    price: getTrimmedTextOrNull(formData.get('price'))?.slice(
      0,
      MAXIMUM_GIFT_PRICE_LENGTH
    ),
    title: title.slice(0, MAXIMUM_GIFT_TITLE_LENGTH),
    url: getHttpUrlOrNull(getTrimmedTextOrNull(formData.get('url'))),
    wishlistId,
  });
  refresh();
}
