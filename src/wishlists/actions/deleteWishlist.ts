'use server';

import { and, eq } from 'drizzle-orm';
import { redirect } from 'next/navigation';

import { database } from '@/db/database';
import { wishlists } from '@/db/schema';
import type { Language } from '@/i18n/types';
import { getLocalizedPath } from '@/i18n/utils/getLocalizedPath';
import { getCurrentUserOrThrow } from '@/users/queries/getCurrentUserOrThrow';

export async function deleteWishlist(language: Language, wishlistId: number) {
  const currentUser = await getCurrentUserOrThrow();
  await database
    .delete(wishlists)
    .where(
      and(eq(wishlists.id, wishlistId), eq(wishlists.ownerId, currentUser.id))
    );
  redirect(getLocalizedPath(language, '/'));
}
