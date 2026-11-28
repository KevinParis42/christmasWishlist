'use client';

import { usePathname } from 'next/navigation';

import { BritishFlag } from '@/i18n/components/BritishFlag';
import { FrenchFlag } from '@/i18n/components/FrenchFlag';
import { LanguageLink } from '@/i18n/components/LanguageLink';
import { useLanguage } from '@/i18n/LanguageProvider';
import { getLocalizedPath } from '@/i18n/utils/getLocalizedPath';
import { removeLanguagePrefix } from '@/i18n/utils/removeLanguagePrefix';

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
