import { usePathname, useSearchParams } from 'next/navigation';
import type { ReactNode } from 'react';

import { useLanguage } from '@/frontend/i18n/LanguageProvider';
import { LANGUAGE_SEARCH_PARAMETER } from '@/shared/i18n/constants';
import type { Language } from '@/shared/i18n/types';
import { getLocalizedPath } from '@/shared/i18n/utils/getLocalizedPath';
import { removePrefix } from '@/shared/i18n/utils/removePrefix';

export function Link({
  children,
  label,
  language,
}: {
  children: ReactNode;
  label: string;
  language: Language;
}) {
  const searchParams = new URLSearchParams(useSearchParams());
  searchParams.set(LANGUAGE_SEARCH_PARAMETER, language);

  return (
    <a
      aria-current={useLanguage() === language ? 'page' : undefined}
      aria-label={label}
      className="rounded p-1 opacity-50 hover:opacity-100 aria-[current=page]:opacity-100 aria-[current=page]:ring-2 aria-[current=page]:ring-berry"
      href={`${getLocalizedPath(language, removePrefix(usePathname()))}?${searchParams}`}
    >
      {children}
    </a>
  );
}
