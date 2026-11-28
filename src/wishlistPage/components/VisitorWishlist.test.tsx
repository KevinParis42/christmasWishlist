import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { GiftsProvider } from '@/gifts/GiftsProvider';
import { LanguageProvider } from '@/i18n/LanguageProvider';
import { UsersProvider } from '@/users/UsersProvider';
import { WishlistsProvider } from '@/wishlists/WishlistsProvider';

import { VisitorWishlist } from './VisitorWishlist';

describe('VisitorWishlist', () => {
  it('lets a visitor buy an available gift', async () => {
    const markGiftPurchased = vi.fn(async () => {});
    render(
      <UsersProvider
        currentUser={{ displayName: 'Tom', id: 2 }}
        users={[{ displayName: 'Léa', id: 1 }]}
      >
        <WishlistsProvider
          wishlists={[{ id: 3, ownerId: 1, title: 'Christmas 2026' }]}
        >
          <GiftsProvider
            gifts={[
              {
                id: 7,
                imageUrl: null,
                note: null,
                price: '€49.99',
                title: 'LEGO Icons Flower Bouquet',
                url: 'https://www.lego.com/en-gb/product/flower-bouquet-10280',
                wishlistId: 3,
              },
            ]}
            markGiftPurchased={markGiftPurchased}
          >
            <VisitorWishlist wishlistId={3} />
          </GiftsProvider>
        </WishlistsProvider>
      </UsersProvider>
    );

    expect(
      screen.getByText("Léa's list. Léa can't see which gifts are bought.")
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'LEGO Icons Flower Bouquet ↗' })
    ).toHaveAttribute(
      'href',
      'https://www.lego.com/en-gb/product/flower-bouquet-10280'
    );
    expect(screen.getByText('Indicative price: €49.99')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: "I'll buy it" }));

    expect(markGiftPurchased).toHaveBeenCalledWith(7, expect.any(FormData));
  });

  it('shows who bought a gift without letting anyone else buy it', () => {
    render(
      <UsersProvider
        currentUser={{ displayName: 'Tom', id: 2 }}
        users={[
          { displayName: 'Léa', id: 1 },
          { displayName: 'Inès', id: 4 },
        ]}
      >
        <WishlistsProvider
          wishlists={[{ id: 3, ownerId: 1, title: 'Christmas 2026' }]}
        >
          <GiftsProvider
            giftPurchases={[{ giftId: 7, purchasedById: 4 }]}
            gifts={[
              {
                id: 7,
                imageUrl: null,
                note: null,
                price: null,
                title: 'LEGO Icons Flower Bouquet',
                url: null,
                wishlistId: 3,
              },
            ]}
          >
            <VisitorWishlist wishlistId={3} />
          </GiftsProvider>
        </WishlistsProvider>
      </UsersProvider>
    );

    expect(screen.getByText('Bought by Inès')).toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('marks the picture of a bought gift, not of an available one', () => {
    render(
      <UsersProvider
        currentUser={{ displayName: 'Tom', id: 2 }}
        users={[
          { displayName: 'Léa', id: 1 },
          { displayName: 'Inès', id: 4 },
        ]}
      >
        <WishlistsProvider
          wishlists={[{ id: 3, ownerId: 1, title: 'Christmas 2026' }]}
        >
          <GiftsProvider
            giftPurchases={[{ giftId: 7, purchasedById: 4 }]}
            gifts={[
              {
                id: 7,
                imageUrl:
                  'https://m.media-amazon.com/images/I/51f5CPSUZwL._SS220_.jpg',
                note: null,
                price: '25,99 €',
                title: "Dingo Disc, Jeu d'équilibre et de dextérité",
                url: 'https://www.amazon.fr/dp/B0FWRWT95X',
                wishlistId: 3,
              },
              {
                id: 8,
                imageUrl: null,
                note: null,
                price: '€49.99',
                title: 'LEGO Icons Flower Bouquet',
                url: 'https://www.lego.com/en-gb/product/flower-bouquet-10280',
                wishlistId: 3,
              },
            ]}
          >
            <VisitorWishlist wishlistId={3} />
          </GiftsProvider>
        </WishlistsProvider>
      </UsersProvider>
    );

    expect(screen.getAllByRole('img', { name: 'Already bought' })).toHaveLength(
      1
    );
    expect(
      screen.getByRole('button', { name: "I'll buy it" })
    ).toBeInTheDocument();
  });

  it('marks a bought gift that has no picture', () => {
    render(
      <UsersProvider
        currentUser={{ displayName: 'Tom', id: 2 }}
        users={[
          { displayName: 'Léa', id: 1 },
          { displayName: 'Inès', id: 4 },
        ]}
      >
        <WishlistsProvider
          wishlists={[{ id: 3, ownerId: 1, title: 'Christmas 2026' }]}
        >
          <GiftsProvider
            giftPurchases={[{ giftId: 7, purchasedById: 4 }]}
            gifts={[
              {
                id: 7,
                imageUrl: null,
                note: null,
                price: null,
                title: 'LEGO Icons Flower Bouquet',
                url: null,
                wishlistId: 3,
              },
            ]}
          >
            <VisitorWishlist wishlistId={3} />
          </GiftsProvider>
        </WishlistsProvider>
      </UsersProvider>
    );

    expect(
      screen.getByRole('img', { name: 'Already bought' })
    ).toBeInTheDocument();
  });

  it('lets the buyer cancel their purchase', async () => {
    const cancelGiftPurchase = vi.fn(async () => {});
    render(
      <UsersProvider
        currentUser={{ displayName: 'Tom', id: 2 }}
        users={[
          { displayName: 'Léa', id: 1 },
          { displayName: 'Tom', id: 2 },
        ]}
      >
        <WishlistsProvider
          wishlists={[{ id: 3, ownerId: 1, title: 'Christmas 2026' }]}
        >
          <GiftsProvider
            cancelGiftPurchase={cancelGiftPurchase}
            giftPurchases={[{ giftId: 7, purchasedById: 2 }]}
            gifts={[
              {
                id: 7,
                imageUrl: null,
                note: null,
                price: null,
                title: 'LEGO Icons Flower Bouquet',
                url: null,
                wishlistId: 3,
              },
            ]}
          >
            <VisitorWishlist wishlistId={3} />
          </GiftsProvider>
        </WishlistsProvider>
      </UsersProvider>
    );

    expect(screen.getByText('You bought it')).toBeInTheDocument();

    await userEvent.click(
      screen.getByRole('button', { name: 'Cancel my purchase' })
    );

    expect(cancelGiftPurchase).toHaveBeenCalledWith(7, expect.any(FormData));
  });

  it('shows the purchase status in french', () => {
    render(
      <LanguageProvider language="fr">
        <UsersProvider
          currentUser={{ displayName: 'Tom', id: 2 }}
          users={[
            { displayName: 'Léa', id: 1 },
            { displayName: 'Inès', id: 4 },
          ]}
        >
          <WishlistsProvider
            wishlists={[{ id: 3, ownerId: 1, title: 'Noël 2026' }]}
          >
            <GiftsProvider
              giftPurchases={[{ giftId: 7, purchasedById: 4 }]}
              gifts={[
                {
                  id: 7,
                  imageUrl: null,
                  note: null,
                  price: null,
                  title: 'LEGO Icons Bouquet de fleurs',
                  url: null,
                  wishlistId: 3,
                },
                {
                  id: 8,
                  imageUrl: null,
                  note: null,
                  price: null,
                  title: 'Casque Sony WH-1000XM5',
                  url: null,
                  wishlistId: 3,
                },
              ]}
            >
              <VisitorWishlist wishlistId={3} />
            </GiftsProvider>
          </WishlistsProvider>
        </UsersProvider>
      </LanguageProvider>
    );

    expect(
      screen.getByText(
        'La liste de Léa. Léa ne voit pas quels cadeaux sont achetés.'
      )
    ).toBeInTheDocument();
    expect(screen.getByText('Acheté par Inès')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Je l’achète' })
    ).toBeInTheDocument();
  });
});
