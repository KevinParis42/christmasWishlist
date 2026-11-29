import { redirect } from 'next/navigation';

import { getCurrentUser } from '@/backend/users/queries/getCurrentUser';
import type { Language } from '@/shared/i18n/types';
import { getLocalizedPath } from '@/shared/i18n/utils/getLocalizedPath';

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
