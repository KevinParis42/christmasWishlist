'use server';

import { redirect } from 'next/navigation';

import { database } from '@/backend/db/database';
import { wishlists } from '@/backend/db/schema/wishlists';
import { getCurrentUserOrThrow } from '@/backend/users/queries/getCurrentUserOrThrow';
import { getTrimmedTextOrNull } from '@/backend/utils/getTrimmedTextOrNull';
import { translate } from '@/shared/i18n/translate';
import type { Language } from '@/shared/i18n/types';
import { getLocalizedPath } from '@/shared/i18n/utils/getLocalizedPath';

export async function createWishlist(language: Language, formData: FormData) {
  const currentUser = await getCurrentUserOrThrow();
  const [createdWishlist] = await database
    .insert(wishlists)
    .values({
      ownerId: currentUser.id,
      title:
        getTrimmedTextOrNull(formData.get('title'))?.slice(0, 100) ??
        translate(language, "{name}'s list", {
          name: currentUser.displayName,
        }),
    })
    .returning({ id: wishlists.id });
  redirect(getLocalizedPath(language, `/wishlists/${createdWishlist.id}`));
}
