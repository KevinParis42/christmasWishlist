'use server';

import { and, eq } from 'drizzle-orm';
import { redirect } from 'next/navigation';

import { database } from '@/backend/db/database';
import { wishlists } from '@/backend/db/schema/wishlists';
import { getCurrentUserOrThrow } from '@/backend/users/queries/getCurrentUserOrThrow';
import type { Language } from '@/shared/i18n/types';
import { getLocalizedPath } from '@/shared/i18n/utils/getLocalizedPath';

export async function deleteWishlist(language: Language, wishlistId: number) {
  const currentUser = await getCurrentUserOrThrow();
  await database
    .delete(wishlists)
    .where(
      and(eq(wishlists.id, wishlistId), eq(wishlists.ownerId, currentUser.id))
    );
  redirect(getLocalizedPath(language, '/'));
}
