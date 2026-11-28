'use client';

import { useLanguage } from './LanguageProvider';
import { translate } from './translate';
import type { TranslationKey, TranslationValues } from './types';

export function useTranslate() {
  const language = useLanguage();

  return (text: TranslationKey, values?: TranslationValues) =>
    translate(language, text, values);
}
