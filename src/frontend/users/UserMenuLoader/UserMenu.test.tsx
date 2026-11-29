import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { LanguageProvider } from '@/frontend/i18n/LanguageProvider';
import { UserMenu } from '@/frontend/users/UserMenuLoader/UserMenu';
import { UsersProvider } from '@/frontend/users/UsersProvider';

describe('UserMenu', () => {
  it('shows the current user and logs them out', async () => {
    const logOut = vi.fn(async () => {});
    render(
      <UsersProvider currentUser={{ displayName: 'Léa', id: 1 }} users={[]}>
        <UserMenu logOut={logOut} />
      </UsersProvider>
    );

    expect(screen.getByText('Léa')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Log out' }));

    expect(logOut).toHaveBeenCalled();
  });

  it('shows nothing to a visitor who is not logged in', () => {
    render(<UserMenu logOut={vi.fn(async () => {})} />);

    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('shows the log out button in french', () => {
    render(
      <LanguageProvider language="fr">
        <UsersProvider currentUser={{ displayName: 'Léa', id: 1 }} users={[]}>
          <UserMenu logOut={vi.fn(async () => {})} />
        </UsersProvider>
      </LanguageProvider>
    );

    expect(
      screen.getByRole('button', { name: 'Se déconnecter' })
    ).toBeInTheDocument();
  });
});
