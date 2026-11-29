'use client';

import { createContext, type ReactNode, useContext } from 'react';

import type { Language } from '@/shared/i18n/types';

const LanguageContext = createContext<Language>('en');

export function LanguageProvider({
  children,
  language,
}: {
  children: ReactNode;
  language: Language;
}) {
  return <LanguageContext value={language}>{children}</LanguageContext>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
