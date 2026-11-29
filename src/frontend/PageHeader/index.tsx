'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';

import { useLocalizedPath } from '@/frontend/i18n/hooks/useLocalizedPath';
import { useTranslate } from '@/frontend/i18n/hooks/useTranslate';
import { LanguageSwitcher } from '@/frontend/PageHeader/LanguageSwitcher';

export function PageHeader({ children }: { children: ReactNode }) {
  const translate = useTranslate();
  const localizePath = useLocalizedPath();

  return (
    <header>
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3">
        <Link className="font-script text-3xl" href={localizePath('/')}>
          {translate('Christmas Lists')} 🎄
        </Link>
        <div className="flex items-center gap-4">
          <LanguageSwitcher />
          {children}
        </div>
      </div>
    </header>
  );
}
