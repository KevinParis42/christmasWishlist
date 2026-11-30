import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Provider as GiftsProvider } from '@/frontend/gifts/Provider';
import { Overview } from '@/frontend/groups/PageLoader/Overview';
import { Provider as GroupsProvider } from '@/frontend/groups/Provider';
import { LanguageProvider } from '@/frontend/i18n/LanguageProvider';
import { Provider as PurchasesProvider } from '@/frontend/purchases/Provider';
import { Provider as UsersProvider } from '@/frontend/users/Provider';
import { Provider as WishlistsProvider } from '@/frontend/wishlists/Provider';

describe('Overview', () => {
  it('shows the group name, separates my wishlists from the other ones and counts the bought gifts only on the other ones', () => {
    render(
      <GroupsProvider
        groups={[
          {
            creatorId: 1,
            id: 1,
            memberCount: 2,
            name: 'Noël famille Paris 2026',
          },
        ]}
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

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Noël famille Paris 2026'
    );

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

  it('links to the french wishlist pages in french', () => {
    render(
      <LanguageProvider language="fr">
        <UsersProvider
          currentUser={{ displayName: 'Léa', id: 1 }}
          users={[{ displayName: 'Tom', id: 2 }]}
        >
          <WishlistsProvider
            wishlists={[{ groupId: 1, id: 5, ownerId: 2, title: 'Mes envies' }]}
          >
            <Overview groupId={1} />
          </WishlistsProvider>
        </UsersProvider>
      </LanguageProvider>
    );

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
