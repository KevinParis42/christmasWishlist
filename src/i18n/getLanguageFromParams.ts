import { notFound } from 'next/navigation';

import { isLanguage } from './utils/isLanguage';

export async function getLanguageFromParams(params: Promise<{ lang: string }>) {
  const { lang } = await params;
  if (!isLanguage(lang)) {
    notFound();
  }

  return lang;
}
