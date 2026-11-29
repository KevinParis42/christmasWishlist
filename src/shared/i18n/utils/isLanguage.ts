import { LANGUAGES } from '@/shared/i18n/constants';
import type { Language } from '@/shared/i18n/types';

export function isLanguage(value: string): value is Language {
  return LANGUAGES.some((language) => language === value);
}
