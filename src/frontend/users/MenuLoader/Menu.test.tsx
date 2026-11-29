import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { LanguageProvider } from '@/frontend/i18n/LanguageProvider';
import { Menu } from '@/frontend/users/MenuLoader/Menu';
import { Provider } from '@/frontend/users/Provider';

describe('Menu', () => {
  it('shows the current user and logs them out', async () => {
    const logOut = vi.fn(async () => {});
    render(
      <Provider currentUser={{ displayName: 'Léa', id: 1 }} users={[]}>
        <Menu logOut={logOut} />
      </Provider>
    );

    expect(screen.getByText('Léa')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Log out' }));

    expect(logOut).toHaveBeenCalled();
  });

  it('shows nothing to a visitor who is not logged in', () => {
    render(<Menu logOut={vi.fn(async () => {})} />);

    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('shows the log out button in french', () => {
    render(
      <LanguageProvider language="fr">
        <Provider currentUser={{ displayName: 'Léa', id: 1 }} users={[]}>
          <Menu logOut={vi.fn(async () => {})} />
        </Provider>
      </LanguageProvider>
    );

    expect(
      screen.getByRole('button', { name: 'Se déconnecter' })
    ).toBeInTheDocument();
  });
});
