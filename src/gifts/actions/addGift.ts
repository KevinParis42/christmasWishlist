'use server';

import { and, eq } from 'drizzle-orm';
import { refresh } from 'next/cache';

import { database } from '@/db/database';
import { gifts, wishlists } from '@/db/schema';
import { getHttpUrlOrNull } from '@/gifts/utils/getHttpUrlOrNull';
import { getCurrentUserOrThrow } from '@/users/queries/getCurrentUserOrThrow';
import { getTrimmedTextOrNull } from '@/utils/getTrimmedTextOrNull';

export async function addGift(wishlistId: number, formData: FormData) {
  const currentUser = await getCurrentUserOrThrow();
  const title = getTrimmedTextOrNull(formData.get('title'));
  if (!title) {
    throw new Error('A gift needs a title');
  }

  const [ownedWishlist] = await database
    .select({ id: wishlists.id })
    .from(wishlists)
    .where(
      and(eq(wishlists.id, wishlistId), eq(wishlists.ownerId, currentUser.id))
    );
  if (!ownedWishlist) {
    throw new Error('Only the owner can add gifts to this wishlist');
  }

  await database.insert(gifts).values({
    note: getTrimmedTextOrNull(formData.get('note'))?.slice(0, 500),
    price: getTrimmedTextOrNull(formData.get('price'))?.slice(0, 30),
    title: title.slice(0, 200),
    url: getHttpUrlOrNull(getTrimmedTextOrNull(formData.get('url'))),
    wishlistId,
  });
  refresh();
}
