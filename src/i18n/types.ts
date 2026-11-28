import type { LANGUAGES } from './constants';
import type frenchTranslations from './fr.json';

export type Language = (typeof LANGUAGES)[number];

export type TranslationKey = keyof typeof frenchTranslations;

export type TranslationValues = Record<string, number | string>;
