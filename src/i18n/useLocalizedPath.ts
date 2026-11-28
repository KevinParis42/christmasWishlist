'use client';

import { useLanguage } from './LanguageProvider';
import { getLocalizedPath } from './utils/getLocalizedPath';

export function useLocalizedPath() {
  const language = useLanguage();

  return (path: string) => getLocalizedPath(language, path);
}
