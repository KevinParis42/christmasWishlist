import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { Invitation } from '@/frontend/groups/JoinLoader/Invitation';
import { Provider as GroupsProvider } from '@/frontend/groups/Provider';
import { LanguageProvider } from '@/frontend/i18n/LanguageProvider';

describe('Invitation', () => {
  it('shows the group I am invited to and joins it on confirmation', async () => {
    const user = userEvent.setup();
    const joinGroup = vi.fn();
    render(
      <GroupsProvider
        groups={[
          {
            creatorId: 2,
            id: 4,
            inviteToken: 'Vb8nQ2wEr5tYu7iOp1aSd3fGh6jKl9zX',
            memberCount: 3,
            name: 'Noël amis',
          },
        ]}
        joinGroup={joinGroup}
      >
        <Invitation groupId={4} />
      </GroupsProvider>
    );

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Join Noël amis'
    );
    expect(
      screen.getByText('3 members are already sharing their lists here.')
    ).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Join the group' }));
    expect(joinGroup).toHaveBeenCalled();
  });

  it('invites me in french', () => {
    render(
      <LanguageProvider language="fr">
        <GroupsProvider
          groups={[
            {
              creatorId: 2,
              id: 4,
              inviteToken: 'Vb8nQ2wEr5tYu7iOp1aSd3fGh6jKl9zX',
              memberCount: 1,
              name: 'Noël amis',
            },
          ]}
        >
          <Invitation groupId={4} />
        </GroupsProvider>
      </LanguageProvider>
    );

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Rejoindre Noël amis'
    );
    expect(
      screen.getByText('1 membre partage déjà ses listes ici.')
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Rejoindre le groupe' })
    ).toBeInTheDocument();
  });
});
