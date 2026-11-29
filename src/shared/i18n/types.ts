import type { LANGUAGES } from '@/shared/i18n/constants';
import type frenchTranslations from '@/shared/i18n/fr.json';

export type Language = (typeof LANGUAGES)[number];

export type TranslationKey = keyof typeof frenchTranslations;

export type TranslationValues = Record<string, number | string>;
