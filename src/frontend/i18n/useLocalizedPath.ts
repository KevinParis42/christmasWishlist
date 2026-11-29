'use client';

import { useLanguage } from '@/frontend/i18n/LanguageProvider';
import { getLocalizedPath } from '@/shared/i18n/utils/getLocalizedPath';

export function useLocalizedPath() {
  const language = useLanguage();

  return (path: string) => getLocalizedPath(language, path);
}
