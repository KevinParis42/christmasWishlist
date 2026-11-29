'use client';

import { usePathname } from 'next/navigation';

import { useLanguage } from '@/frontend/i18n/LanguageProvider';
import { BritishFlag } from '@/frontend/PageHeader/LanguageSwitcher/BritishFlag';
import { FrenchFlag } from '@/frontend/PageHeader/LanguageSwitcher/FrenchFlag';
import { LanguageLink } from '@/frontend/PageHeader/LanguageSwitcher/LanguageLink';
import { removeLanguagePrefix } from '@/frontend/PageHeader/LanguageSwitcher/utils/removeLanguagePrefix';
import { getLocalizedPath } from '@/shared/i18n/utils/getLocalizedPath';

export function LanguageSwitcher() {
  const language = useLanguage();
  const pathname = removeLanguagePrefix(usePathname());

  return (
    <nav className="flex gap-1">
      <LanguageLink
        href={getLocalizedPath('en', pathname)}
        isCurrent={language === 'en'}
        label="English"
      >
        <BritishFlag />
      </LanguageLink>
      <LanguageLink
        href={getLocalizedPath('fr', pathname)}
        isCurrent={language === 'fr'}
        label="Français"
      >
        <FrenchFlag />
      </LanguageLink>
    </nav>
  );
}
