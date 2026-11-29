import type { Metadata } from 'next';
import { Suspense } from 'react';

import { PageHeader } from '@/frontend/components/PageHeader';
import { getLanguageFromParams } from '@/frontend/i18n/getLanguageFromParams';
import { LanguageProvider } from '@/frontend/i18n/LanguageProvider';
import { UserMenuLoader } from '@/frontend/users/components/UserMenuLoader';
import { LANGUAGES } from '@/shared/i18n/constants';
import { translate } from '@/shared/i18n/translate';

export const instant = false;

export function generateStaticParams() {
  return LANGUAGES.map((language) => ({ lang: language }));
}

export async function generateMetadata({
  params,
}: LayoutProps<'/[lang]'>): Promise<Metadata> {
  const language = await getLanguageFromParams(params);
  return {
    description: translate(
      language,
      'Share your Christmas lists without spoiling the surprise'
    ),
    title: translate(language, 'Christmas Lists'),
  };
}

export default async function LanguageLayout({
  children,
  params,
}: LayoutProps<'/[lang]'>) {
  const language = await getLanguageFromParams(params);

  return (
    <LanguageProvider language={language}>
      <div className="flex flex-1 flex-col" lang={language}>
        <PageHeader>
          <Suspense>
            <UserMenuLoader language={language} />
          </Suspense>
        </PageHeader>
        <main className="mx-auto w-full max-w-6xl px-4 py-8">{children}</main>
      </div>
    </LanguageProvider>
  );
}
