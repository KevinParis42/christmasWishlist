'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';

import { LanguageSwitcher } from '@/i18n/components/LanguageSwitcher';
import { useLocalizedPath } from '@/i18n/useLocalizedPath';
import { useTranslate } from '@/i18n/useTranslate';

export function PageHeader({ children }: { children: ReactNode }) {
  const translate = useTranslate();
  const localizePath = useLocalizedPath();

  return (
    <header className="border-b border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto flex w-full max-w-4xl flex-wrap items-center justify-between gap-4 px-4 py-3">
        <Link className="font-semibold" href={localizePath('/')}>
          🎄 {translate('Christmas Lists')}
        </Link>
        <div className="flex items-center gap-4">
          <LanguageSwitcher />
          {children}
        </div>
      </div>
    </header>
  );
}
