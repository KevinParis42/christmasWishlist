'use server';

import { eq } from 'drizzle-orm';
import { refresh } from 'next/cache';

import { database } from '@/db/database';
import { gifts } from '@/db/schema';
import {
  MAXIMUM_GIFT_NOTE_LENGTH,
  MAXIMUM_GIFT_PRICE_LENGTH,
  MAXIMUM_GIFT_TITLE_LENGTH,
} from '@/gifts/constants';
import type { AmazonImportState } from '@/gifts/types';
import { fetchAmazonWishlistGifts } from '@/gifts/utils/fetchAmazonWishlistGifts';
import { getAmazonWishlistUrlOrNull } from '@/gifts/utils/getAmazonWishlistUrlOrNull';
import { getCurrentUserOrThrow } from '@/users/queries/getCurrentUserOrThrow';
import { getTrimmedTextOrNull } from '@/utils/getTrimmedTextOrNull';
import { isWishlistOwnedBy } from '@/wishlists/queries/isWishlistOwnedBy';

export async function importAmazonWishlist(
  wishlistId: number,
  _previousState: AmazonImportState,
  formData: FormData
): Promise<AmazonImportState> {
  const currentUser = await getCurrentUserOrThrow();
  if (!(await isWishlistOwnedBy(wishlistId, currentUser.id))) {
    throw new Error('Only the owner can import gifts into this wishlist');
  }
  const amazonWishlistUrl = getAmazonWishlistUrlOrNull(
    getTrimmedTextOrNull(formData.get('url'))
  );
  if (!amazonWishlistUrl) {
    return {
      errorKey: 'This is not an Amazon wishlist link',
      importedGiftCount: null,
    };
  }
  const amazonGifts = await fetchAmazonWishlistGifts(amazonWishlistUrl);
  if (!amazonGifts) {
    return {
      errorKey: 'Amazon refused access, try again later',
      importedGiftCount: null,
    };
  }
  if (amazonGifts.length === 0) {
    return {
      errorKey: 'This Amazon wishlist is empty or private',
      importedGiftCount: null,
    };
  }

  const existingGiftUrls = new Set(
    (
      await database
        .select({ url: gifts.url })
        .from(gifts)
        .where(eq(gifts.wishlistId, wishlistId))
    ).map((gift) => gift.url)
  );
  const newGifts = amazonGifts.filter(
    (gift) => !existingGiftUrls.has(gift.url)
  );
  if (newGifts.length > 0) {
    await database.insert(gifts).values(
      newGifts.map((gift) => ({
        imageUrl: gift.imageUrl,
        note: gift.note?.slice(0, MAXIMUM_GIFT_NOTE_LENGTH),
        price: gift.price?.slice(0, MAXIMUM_GIFT_PRICE_LENGTH),
        title: gift.title.slice(0, MAXIMUM_GIFT_TITLE_LENGTH),
        url: gift.url,
        wishlistId,
      }))
    );
    refresh();
  }
  return { errorKey: null, importedGiftCount: newGifts.length };
}
