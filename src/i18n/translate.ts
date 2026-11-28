import frenchTranslations from './fr.json';
import type { Language, TranslationKey, TranslationValues } from './types';

export function translate(
  language: Language,
  text: TranslationKey,
  values: TranslationValues = {}
) {
  return Object.entries(values).reduce(
    (translatedText, [name, value]) =>
      translatedText.replaceAll(`{${name}}`, String(value)),
    language === 'fr' ? frenchTranslations[text] : text
  );
}
