'use server';

import { and, eq } from 'drizzle-orm';
import { redirect } from 'next/navigation';

import { database } from '@/backend/db/database';
import { wishlists } from '@/backend/db/schema/wishlists';
import { getCurrentOrThrow } from '@/backend/users/queries/getCurrentOrThrow';
import type { Language } from '@/shared/i18n/types';
import { getLocalizedPath } from '@/shared/i18n/utils/getLocalizedPath';

export async function remove(language: Language, wishlistId: number) {
  const currentUser = await getCurrentOrThrow();
  const [deletedWishlist] = await database
    .delete(wishlists)
    .where(
      and(eq(wishlists.id, wishlistId), eq(wishlists.ownerId, currentUser.id))
    )
    .returning({ groupId: wishlists.groupId });
  redirect(
    getLocalizedPath(
      language,
      deletedWishlist ? `/groups/${deletedWishlist.groupId}` : '/'
    )
  );
}
