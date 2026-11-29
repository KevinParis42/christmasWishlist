import type { Language } from '@/shared/i18n/types';

export function getLocalizedPath(language: Language, path: string) {
  if (language === 'en') {
    return path;
  }
  return path === '/' ? '/fr' : `/fr${path}`;
}
