'use client';

import { useLanguage } from '@/frontend/i18n/LanguageProvider';
import { translate } from '@/shared/i18n/translate';
import type { TranslationKey, TranslationValues } from '@/shared/i18n/types';

export function useTranslate() {
  const language = useLanguage();

  return (text: TranslationKey, values?: TranslationValues) =>
    translate(language, text, values);
}
