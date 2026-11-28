import { LANGUAGES } from '../constants';
import type { Language } from '../types';

export function isLanguage(value: string): value is Language {
  return LANGUAGES.some((language) => language === value);
}
