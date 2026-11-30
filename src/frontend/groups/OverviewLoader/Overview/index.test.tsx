import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Overview } from '@/frontend/groups/OverviewLoader/Overview';
import { Provider as GroupsProvider } from '@/frontend/groups/Provider';
import { LanguageProvider } from '@/frontend/i18n/LanguageProvider';

describe('Overview', () => {
  it('links to each of my groups with its member count', () => {
    render(
      <GroupsProvider
        groups={[
          {
            creatorId: 1,
            id: 1,
            inviteToken: 'kT3vQ9xLm2RfA7pZc8WbN1yHd4GsJ6eU',
            memberCount: 6,
            name: 'Noël famille Paris 2026',
          },
          {
            creatorId: 2,
            id: 4,
            inviteToken: 'Vb8nQ2wEr5tYu7iOp1aSd3fGh6jKl9zX',
            memberCount: 1,
            name: 'Noël amis',
          },
        ]}
      >
        <Overview />
      </GroupsProvider>
    );

    expect(
      within(screen.getByRole('region', { name: 'My groups' })).getByRole(
        'link',
        { name: /Noël famille Paris 2026/ }
      )
    ).toHaveAttribute('href', '/groups/1');
    expect(
      within(screen.getByRole('region', { name: 'My groups' })).getByRole(
        'link',
        { name: /Noël famille Paris 2026/ }
      )
    ).toHaveTextContent('6 members');
    expect(
      within(screen.getByRole('region', { name: 'My groups' })).getByRole(
        'link',
        { name: /Noël amis/ }
      )
    ).toHaveTextContent('1 member');
    expect(
      screen.getByRole('button', { name: 'Create a group' })
    ).toBeInTheDocument();
  });

  it('invites me in french to create a group or to ask for a link when I have none', () => {
    render(
      <LanguageProvider language="fr">
        <GroupsProvider groups={[]}>
          <Overview />
        </GroupsProvider>
      </LanguageProvider>
    );

    expect(
      screen.getByText(
        'Tu ne fais partie d’aucun groupe. Crée-en un, ou demande un lien d’invitation à un proche.'
      )
    ).toBeInTheDocument();
    expect(
      screen.getByRole('textbox', { name: 'Nom du nouveau groupe' })
    ).toBeInTheDocument();
  });
});
