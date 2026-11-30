'use server';

import { redirect } from 'next/navigation';

import { database } from '@/backend/db/database';
import { wishlists } from '@/backend/db/schema/wishlists';
import { isMember } from '@/backend/groups/queries/isMember';
import { getCurrentOrThrow } from '@/backend/users/queries/getCurrentOrThrow';
import { getTrimmedTextOrNull } from '@/backend/utils/getTrimmedTextOrNull';
import { translate } from '@/shared/i18n/translate';
import type { Language } from '@/shared/i18n/types';
import { getLocalizedPath } from '@/shared/i18n/utils/getLocalizedPath';
import { MAXIMUM_WISHLIST_TITLE_LENGTH } from '@/shared/wishlists/constants';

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
