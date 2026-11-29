'use client';

import { usePathname } from 'next/navigation';

import { BritishFlag } from '@/frontend/i18n/components/BritishFlag';
import { FrenchFlag } from '@/frontend/i18n/components/FrenchFlag';
import { LanguageLink } from '@/frontend/i18n/components/LanguageLink';
import { useLanguage } from '@/frontend/i18n/LanguageProvider';
import { removeLanguagePrefix } from '@/frontend/i18n/utils/removeLanguagePrefix';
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
