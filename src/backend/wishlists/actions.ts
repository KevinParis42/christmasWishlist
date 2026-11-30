'use server';

import { and, eq } from 'drizzle-orm';
import { refresh } from 'next/cache';
import { redirect } from 'next/navigation';

import { database } from '@/backend/db/database';
import { wishlists } from '@/backend/db/schema/wishlists';
import { isMember } from '@/backend/groups/queries';
import { getCurrentOrThrow } from '@/backend/users/queries';
import { getTrimmedTextOrNull } from '@/backend/utils/getTrimmedTextOrNull';
import { translate } from '@/shared/i18n/translate';
import type { Language } from '@/shared/i18n/types';
import { getLocalizedPath } from '@/shared/i18n/utils/getLocalizedPath';
import { MAXIMUM_WISHLIST_TITLE_LENGTH } from '@/shared/wishlists/constants';
import type { RenameFormState } from '@/shared/wishlists/types';

export async function create(
  language: Language,
  groupId: number,
  formData: FormData
) {
  const currentUser = await getCurrentOrThrow();
  if (!(await isMember(groupId, currentUser.id))) {
    throw new Error('Only the members can add a list to this group');
  }
  const [createdWishlist] = await database
    .insert(wishlists)
    .values({
      groupId,
      ownerId: currentUser.id,
      title:
        getTrimmedTextOrNull(formData.get('title'))
          ?.slice(0, MAXIMUM_WISHLIST_TITLE_LENGTH)
          .trimEnd() ??
        translate(language, "{name}'s list", {
          name: currentUser.displayName,
        }),
    })
    .returning({ id: wishlists.id });
  redirect(getLocalizedPath(language, `/wishlists/${createdWishlist.id}`));
}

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
