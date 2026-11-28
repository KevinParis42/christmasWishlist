import { redirect } from 'next/navigation';

import type { Language } from '@/i18n/types';
import { getLocalizedPath } from '@/i18n/utils/getLocalizedPath';
import { getCurrentUser } from '@/users/queries/getCurrentUser';

export async function requireCurrentUser(language: Language, path: string) {
  const currentUser = await getCurrentUser();
  if (!currentUser) {
    redirect(
      getLocalizedPath(
        language,
        `/login?next=${encodeURIComponent(getLocalizedPath(language, path))}`
      )
    );
  }
  return currentUser;
}
