import { redirect } from 'next/navigation';

import { getCurrent } from '@/backend/users/queries/getCurrent';
import type { Language } from '@/shared/i18n/types';
import { getLocalizedPath } from '@/shared/i18n/utils/getLocalizedPath';

export async function requireCurrent(language: Language, path: string) {
  const currentUser = await getCurrent();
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
