'use server';

import { redirect } from 'next/navigation';

import { database } from '@/db/database';
import { wishlists } from '@/db/schema';
import { translate } from '@/i18n/translate';
import type { Language } from '@/i18n/types';
import { getLocalizedPath } from '@/i18n/utils/getLocalizedPath';
import { getCurrentUserOrThrow } from '@/users/queries/getCurrentUserOrThrow';
import { getTrimmedTextOrNull } from '@/utils/getTrimmedTextOrNull';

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
