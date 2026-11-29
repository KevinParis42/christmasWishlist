'use server';

import { and, eq, inArray } from 'drizzle-orm';
import { refresh } from 'next/cache';

import { database } from '@/backend/db/database';
import { gifts } from '@/backend/db/schema/gifts';
import { getValuesFromFormData } from '@/backend/gifts/utils/getValuesFromFormData';
import { getCurrentOrThrow } from '@/backend/users/queries/getCurrentOrThrow';
import { selectIdsOwnedBy } from '@/backend/wishlists/queries/selectIdsOwnedBy';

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
