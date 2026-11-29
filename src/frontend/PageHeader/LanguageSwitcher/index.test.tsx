import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { LanguageProvider } from '@/frontend/i18n/LanguageProvider';
import { LanguageSwitcher } from '@/frontend/PageHeader/LanguageSwitcher';

describe('LanguageSwitcher', () => {
  it('links to the same page in each language, keeps its search params and asks to remember the pick', () => {
    window.history.replaceState(null, '', '/fr/wishlists/3?view=list');
    render(
      <LanguageProvider language="fr">
        <LanguageSwitcher />
      </LanguageProvider>
    );

    expect(screen.getByRole('link', { name: 'English' })).toHaveAttribute(
      'href',
      '/wishlists/3?view=list&language=en'
    );
    expect(screen.getByRole('link', { name: 'Français' })).toHaveAttribute(
      'href',
      '/fr/wishlists/3?view=list&language=fr'
    );
    expect(screen.getByRole('link', { name: 'Français' })).toHaveAttribute(
      'aria-current',
      'page'
    );
  });
});
