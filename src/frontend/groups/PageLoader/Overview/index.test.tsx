import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { Provider as GiftsProvider } from '@/frontend/gifts/Provider';
import { Overview } from '@/frontend/groups/PageLoader/Overview';
import { Provider as GroupsProvider } from '@/frontend/groups/Provider';
import { LanguageProvider } from '@/frontend/i18n/LanguageProvider';
import { Provider as PurchasesProvider } from '@/frontend/purchases/Provider';
import { Provider as UsersProvider } from '@/frontend/users/Provider';
import { Provider as WishlistsProvider } from '@/frontend/wishlists/Provider';

describe('Overview', () => {
  it('links back to my groups, shows the group name, lets its creator copy and regenerate the invitation link, separates my wishlists from the other ones and counts the bought gifts only on the other ones', async () => {
    const user = userEvent.setup();
    const regenerateInviteLink = vi.fn();
    render(
      <GroupsProvider
        groups={[
          {
            creatorId: 1,
            id: 1,
            inviteToken: 'kT3vQ9xLm2RfA7pZc8WbN1yHd4GsJ6eU',
            memberCount: 2,
            name: 'Noël famille Paris 2026',
          },
        ]}
        regenerateInviteLink={regenerateInviteLink}
      >
        <UsersProvider
          currentUser={{ displayName: 'Léa', id: 1 }}
          users={[
            { displayName: 'Léa', id: 1 },
            { displayName: 'Tom', id: 2 },
          ]}
        >
          <WishlistsProvider
            wishlists={[
              { groupId: 1, id: 3, ownerId: 1, title: 'Christmas 2026' },
              { groupId: 1, id: 5, ownerId: 2, title: 'My wishes' },
            ]}
          >
            <GiftsProvider
              gifts={[
                {
                  currency: 'EUR',
                  id: 7,
                  imageUrl: null,
                  note: null,
                  price: null,
                  title: 'LEGO Icons Flower Bouquet',
                  url: null,
                  wishlistId: 3,
                },
                {
                  currency: 'EUR',
                  id: 8,
                  imageUrl: null,
                  note: null,
                  price: null,
                  title: 'Sony WH-1000XM5 headphones',
                  url: null,
                  wishlistId: 5,
                },
                {
                  currency: 'EUR',
                  id: 9,
                  imageUrl: null,
                  note: null,
                  price: null,
                  title: 'Nintendo Switch 2',
                  url: null,
                  wishlistId: 5,
                },
              ]}
            >
              <PurchasesProvider
                purchases={[
                  { buyerIds: [2], giftId: 7, requiredBuyerCount: 1 },
                  { buyerIds: [1], giftId: 8, requiredBuyerCount: 1 },
                  { buyerIds: [1], giftId: 9, requiredBuyerCount: 2 },
                ]}
              >
                <Overview groupId={1} />
              </PurchasesProvider>
            </GiftsProvider>
          </WishlistsProvider>
        </UsersProvider>
      </GroupsProvider>
    );

    expect(
      screen.getByRole('link', { name: 'Back to my groups' })
    ).toHaveAttribute('href', '/');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Noël famille Paris 2026'
    );
    await user.click(
      screen.getByRole('button', { name: 'Copy the invitation link' })
    );
    expect(await navigator.clipboard.readText()).toBe(
      'http://localhost:3000/groups/join/kT3vQ9xLm2RfA7pZc8WbN1yHd4GsJ6eU'
    );
    expect(
      screen.getByRole('button', { name: 'Invitation link copied ✓' })
    ).toBeInTheDocument();
    await user.click(
      screen.getByRole('button', { name: 'Regenerate the link' })
    );
    expect(regenerateInviteLink).toHaveBeenCalledWith(1);
    expect(
      within(screen.getByRole('region', { name: 'My lists' })).getByRole(
        'link',
        { name: /Christmas 2026/ }
      )
    ).toHaveTextContent('Léa · 1 gift');
    expect(
      within(screen.getByRole('region', { name: 'My lists' })).getByRole(
        'link',
        { name: /Christmas 2026/ }
      )
    ).toHaveAttribute('href', '/wishlists/3');
    expect(
      within(
        screen.getByRole('region', { name: "Other people's lists" })
      ).getByRole('link', { name: /My wishes/ })
    ).toHaveTextContent('Tom · 1/2 gifts bought');
  });

  it('links back to my groups and to the french wishlist pages in french, and hides the link regeneration from the other members', async () => {
    const user = userEvent.setup();
    render(
      <LanguageProvider language="fr">
        <GroupsProvider
          groups={[
            {
              creatorId: 2,
              id: 1,
              inviteToken: 'kT3vQ9xLm2RfA7pZc8WbN1yHd4GsJ6eU',
              memberCount: 2,
              name: 'Noël famille Paris 2026',
            },
          ]}
        >
          <UsersProvider
            currentUser={{ displayName: 'Léa', id: 1 }}
            users={[{ displayName: 'Tom', id: 2 }]}
          >
            <WishlistsProvider
              wishlists={[
                { groupId: 1, id: 5, ownerId: 2, title: 'Mes envies' },
              ]}
            >
              <Overview groupId={1} />
            </WishlistsProvider>
          </UsersProvider>
        </GroupsProvider>
      </LanguageProvider>
    );

    expect(
      screen.getByRole('link', { name: 'Retour à mes groupes' })
    ).toHaveAttribute('href', '/fr');
    await user.click(
      screen.getByRole('button', { name: 'Copier le lien d’invitation' })
    );
    expect(await navigator.clipboard.readText()).toBe(
      'http://localhost:3000/fr/groups/join/kT3vQ9xLm2RfA7pZc8WbN1yHd4GsJ6eU'
    );
    expect(
      screen.queryByRole('button', { name: 'Régénérer le lien' })
    ).not.toBeInTheDocument();

    expect(
      screen.getByText('Tu n’as pas encore de liste.')
    ).toBeInTheDocument();
    expect(
      within(
        screen.getByRole('region', { name: 'Les listes des autres' })
      ).getByRole('link', { name: /Mes envies/ })
    ).toHaveAttribute('href', '/fr/wishlists/5');
    expect(
      within(
        screen.getByRole('region', { name: 'Les listes des autres' })
      ).getByRole('link', { name: /Mes envies/ })
    ).toHaveTextContent('Tom · 0 cadeau');
  });
});
