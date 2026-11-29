'use server';

import { and, eq } from 'drizzle-orm';
import { refresh } from 'next/cache';

import { database } from '@/backend/db/database';
import { wishlists } from '@/backend/db/schema/wishlists';
import { getCurrentOrThrow } from '@/backend/users/queries/getCurrentOrThrow';
import { getTrimmedTextOrNull } from '@/backend/utils/getTrimmedTextOrNull';
import { MAXIMUM_WISHLIST_TITLE_LENGTH } from '@/shared/wishlists/constants';
import type { RenameFormState } from '@/shared/wishlists/types';

export async function rename(
  wishlistId: number,
  formData: FormData
): Promise<RenameFormState> {
  const currentUser = await getCurrentOrThrow();
  const title = getTrimmedTextOrNull(formData.get('title'))
    ?.slice(0, MAXIMUM_WISHLIST_TITLE_LENGTH)
    .trimEnd();
  if (!title) {
    return { errorKey: 'A list needs a name' };
  }

  const renamedWishlists = await database
    .update(wishlists)
    .set({ title })
    .where(
      and(eq(wishlists.id, wishlistId), eq(wishlists.ownerId, currentUser.id))
    )
    .returning({ id: wishlists.id });
  if (renamedWishlists.length === 0) {
    return { errorKey: 'This list could not be renamed' };
  }
  refresh();
  return { errorKey: null };
}
