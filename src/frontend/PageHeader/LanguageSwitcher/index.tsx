'use client';

import { usePathname } from 'next/navigation';

import { useLanguage } from '@/frontend/i18n/LanguageProvider';
import { BritishFlag } from '@/frontend/PageHeader/LanguageSwitcher/BritishFlag';
import { FrenchFlag } from '@/frontend/PageHeader/LanguageSwitcher/FrenchFlag';
import { Link } from '@/frontend/PageHeader/LanguageSwitcher/Link';
import { removePrefix } from '@/frontend/PageHeader/LanguageSwitcher/utils/removePrefix';
import { getLocalizedPath } from '@/shared/i18n/utils/getLocalizedPath';

export function LanguageSwitcher() {
  const language = useLanguage();
  const pathname = removePrefix(usePathname());

  return (
    <nav className="flex gap-1">
      <Link
        href={getLocalizedPath('en', pathname)}
        isCurrent={language === 'en'}
        label="English"
      >
        <BritishFlag />
      </Link>
      <Link
        href={getLocalizedPath('fr', pathname)}
        isCurrent={language === 'fr'}
        label="Français"
      >
        <FrenchFlag />
      </Link>
    </nav>
  );
}
