import { notFound } from 'next/navigation';

import { isLanguage } from '@/shared/i18n/utils/isLanguage';

export async function getLanguageFromParams(params: Promise<{ lang: string }>) {
  const { lang } = await params;
  if (!isLanguage(lang)) {
    notFound();
  }

  return lang;
}
