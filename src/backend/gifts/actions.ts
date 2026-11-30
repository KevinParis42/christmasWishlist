'use server';

import { and, eq, inArray } from 'drizzle-orm';
import { refresh } from 'next/cache';

import { database } from '@/backend/db/database';
import { gifts } from '@/backend/db/schema/gifts';
import { fetchAmazonWishlist } from '@/backend/gifts/utils/fetchAmazonWishlist';
import { getAmazonWishlistUrlOrNull } from '@/backend/gifts/utils/getAmazonWishlistUrlOrNull';
import { getValuesFromFormData } from '@/backend/gifts/utils/getValuesFromFormData';
import { getCurrentOrThrow } from '@/backend/users/queries';
import { getTrimmedTextOrNull } from '@/backend/utils/getTrimmedTextOrNull';
import { isOwnedBy, selectIdsOwnedBy } from '@/backend/wishlists/queries';
import {
  MAXIMUM_GIFT_NOTE_LENGTH,
  MAXIMUM_GIFT_TITLE_LENGTH,
} from '@/shared/gifts/constants';
import type { AmazonImportState } from '@/shared/gifts/types';

export async function add(wishlistId: number, formData: FormData) {
  const currentUser = await getCurrentOrThrow();
  const giftValues = getValuesFromFormData(formData);
  if (!(await isOwnedBy(wishlistId, currentUser.id))) {
    throw new Error('Only the owner can add gifts to this wishlist');
  }

  await database.insert(gifts).values({ ...giftValues, wishlistId });
  refresh();
}

export async function importAmazonWishlist(
  wishlistId: number,
  _previousState: AmazonImportState,
  formData: FormData
): Promise<AmazonImportState> {
  const currentUser = await getCurrentOrThrow();
  if (!(await isOwnedBy(wishlistId, currentUser.id))) {
    throw new Error('Only the owner can import gifts into this wishlist');
  }
  const amazonWishlistUrl = getAmazonWishlistUrlOrNull(
    getTrimmedTextOrNull(formData.get('url'))
  );
  if (!amazonWishlistUrl) {
    return {
      completedGiftCount: null,
      errorKey: 'This is not an Amazon wishlist link',
      importedGiftCount: null,
    };
  }
  const amazonGifts = await fetchAmazonWishlist(amazonWishlistUrl);
  if (!amazonGifts) {
    return {
      completedGiftCount: null,
      errorKey: 'Amazon refused access, try again later',
      importedGiftCount: null,
    };
  }
  if (amazonGifts.length === 0) {
    return {
      completedGiftCount: null,
      errorKey: 'This Amazon wishlist is empty or private',
      importedGiftCount: null,
    };
  }

  const existingGiftsByUrl = new Map(
    (
      await database
        .select({
          id: gifts.id,
          imageUrl: gifts.imageUrl,
          price: gifts.price,
          url: gifts.url,
        })
        .from(gifts)
        .where(eq(gifts.wishlistId, wishlistId))
    ).map((gift) => [gift.url, gift])
  );
  const newGifts = amazonGifts.filter(
    (gift) => !existingGiftsByUrl.has(gift.url)
  );
  const giftCompletions = amazonGifts.flatMap((amazonGift) => {
    const existingGift = existingGiftsByUrl.get(amazonGift.url);
    if (!existingGift) {
      return [];
    }
    const isPriceMissing =
      existingGift.price === null && amazonGift.price !== null;
    const isImageMissing =
      existingGift.imageUrl === null && amazonGift.imageUrl !== null;
    if (!isPriceMissing && !isImageMissing) {
      return [];
    }
    return [
      {
        giftId: existingGift.id,
        values: {
          ...(isPriceMissing && {
            currency: amazonGift.currency,
            price: amazonGift.price,
          }),
          ...(isImageMissing && { imageUrl: amazonGift.imageUrl }),
        },
      },
    ];
  });

  if (newGifts.length > 0) {
    await database.insert(gifts).values(
      newGifts.map((gift) => ({
        currency: gift.currency,
        imageUrl: gift.imageUrl,
        note: gift.note?.slice(0, MAXIMUM_GIFT_NOTE_LENGTH),
        price: gift.price,
        title: gift.title.slice(0, MAXIMUM_GIFT_TITLE_LENGTH),
        url: gift.url,
        wishlistId,
      }))
    );
  }
  await Promise.all(
    giftCompletions.map(({ giftId, values }) =>
      database.update(gifts).set(values).where(eq(gifts.id, giftId))
    )
  );
  if (newGifts.length > 0 || giftCompletions.length > 0) {
    refresh();
  }
  return {
    completedGiftCount: giftCompletions.length,
    errorKey: null,
    importedGiftCount: newGifts.length,
  };
}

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

export async function update(giftId: number, formData: FormData) {
  const currentUser = await getCurrentOrThrow();
  await database
    .update(gifts)
    .set(getValuesFromFormData(formData))
    .where(
      and(
        eq(gifts.id, giftId),
        inArray(gifts.wishlistId, selectIdsOwnedBy(currentUser.id))
      )
    );
  refresh();
}
