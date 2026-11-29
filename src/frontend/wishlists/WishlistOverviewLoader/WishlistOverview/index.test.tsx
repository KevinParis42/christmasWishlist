import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { GiftsProvider } from '@/frontend/gifts/GiftsProvider';
import { LanguageProvider } from '@/frontend/i18n/LanguageProvider';
import { UsersProvider } from '@/frontend/users/UsersProvider';
import { WishlistOverview } from '@/frontend/wishlists/WishlistOverviewLoader/WishlistOverview';
import { WishlistsProvider } from '@/frontend/wishlists/WishlistsProvider';

describe('WishlistOverview', () => {
  it('separates my wishlists from the other ones', () => {
    render(
      <UsersProvider
        currentUser={{ displayName: 'Léa', id: 1 }}
        users={[
          { displayName: 'Léa', id: 1 },
          { displayName: 'Tom', id: 2 },
        ]}
      >
        <WishlistsProvider
          wishlists={[
            { id: 3, ownerId: 1, title: 'Christmas 2026' },
            { id: 5, ownerId: 2, title: 'My wishes' },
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
            <WishlistOverview />
          </GiftsProvider>
        </WishlistsProvider>
      </UsersProvider>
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
    ).toHaveTextContent('Tom · 2 gifts');
  });

  it('links to the french wishlist pages in french', () => {
    render(
      <LanguageProvider language="fr">
        <UsersProvider
          currentUser={{ displayName: 'Léa', id: 1 }}
          users={[{ displayName: 'Tom', id: 2 }]}
        >
          <WishlistsProvider
            wishlists={[{ id: 5, ownerId: 2, title: 'Mes envies' }]}
          >
            <WishlistOverview />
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
