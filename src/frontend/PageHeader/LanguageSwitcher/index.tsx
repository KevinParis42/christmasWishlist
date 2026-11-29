'use client';

import { BritishFlag } from '@/frontend/PageHeader/LanguageSwitcher/BritishFlag';
import { FrenchFlag } from '@/frontend/PageHeader/LanguageSwitcher/FrenchFlag';
import { Link } from '@/frontend/PageHeader/LanguageSwitcher/Link';

export function LanguageSwitcher() {
  return (
    <nav className="flex gap-1">
      <Link label="English" language="en">
        <BritishFlag />
      </Link>
      <Link label="Français" language="fr">
        <FrenchFlag />
      </Link>
    </nav>
  );
}
