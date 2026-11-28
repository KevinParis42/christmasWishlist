import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { GiftsProvider } from '@/gifts/GiftsProvider';
import { UsersProvider } from '@/users/UsersProvider';
import { WishlistsProvider } from '@/wishlists/WishlistsProvider';

import { OwnerWishlist } from './OwnerWishlist';

describe('OwnerWishlist', () => {
  it('shows the gifts with no purchase action or status', () => {
    render(
      <UsersProvider
        currentUser={{ displayName: 'Léa', id: 1 }}
        users={[{ displayName: 'Léa', id: 1 }]}
      >
        <WishlistsProvider
          wishlists={[{ id: 3, ownerId: 1, title: 'Christmas 2026' }]}
        >
          <GiftsProvider
            gifts={[
              {
                id: 7,
                note: 'The 10280 model',
                price: '€49.99',
                title: 'LEGO Icons Flower Bouquet',
                url: 'https://www.lego.com/en-gb/product/flower-bouquet-10280',
                wishlistId: 3,
              },
            ]}
          >
            <OwnerWishlist wishlistId={3} />
          </GiftsProvider>
        </WishlistsProvider>
      </UsersProvider>
    );

    expect(
      screen.getByRole('heading', { name: 'Christmas 2026' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'LEGO Icons Flower Bouquet ↗' })
    ).toBeInTheDocument();
    expect(screen.getByText('The 10280 model')).toBeInTheDocument();
    expect(screen.queryByText(/Bought/)).not.toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: "I'll buy it" })
    ).not.toBeInTheDocument();
  });

  it('adds a gift from the form', async () => {
    const addGift = vi.fn(async (_formData: FormData) => {});
    render(
      <WishlistsProvider
        wishlists={[{ id: 3, ownerId: 1, title: 'Christmas 2026' }]}
      >
        <GiftsProvider addGift={addGift}>
          <OwnerWishlist wishlistId={3} />
        </GiftsProvider>
      </WishlistsProvider>
    );

    await userEvent.type(
      screen.getByRole('textbox', { name: 'Gift' }),
      'Sony WH-1000XM5 headphones'
    );
    await userEvent.type(
      screen.getByRole('textbox', { name: 'Link (optional)' }),
      'https://electronics.sony.com/audio/headphones/headband/p/wh1000xm5-b'
    );
    await userEvent.click(screen.getByRole('button', { name: 'Add' }));

    expect(addGift.mock.calls[0][0].get('title')).toBe(
      'Sony WH-1000XM5 headphones'
    );
    expect(addGift.mock.calls[0][0].get('url')).toBe(
      'https://electronics.sony.com/audio/headphones/headband/p/wh1000xm5-b'
    );
  });

  it('imports an Amazon wishlist and tells how many gifts were added', async () => {
    const importAmazonWishlist = vi.fn(
      async (_previousState: unknown, _formData: FormData) => ({
        errorKey: null,
        importedGiftCount: 12,
      })
    );
    render(
      <WishlistsProvider
        wishlists={[{ id: 3, ownerId: 1, title: 'Christmas 2026' }]}
      >
        <GiftsProvider importAmazonWishlist={importAmazonWishlist}>
          <OwnerWishlist wishlistId={3} />
        </GiftsProvider>
      </WishlistsProvider>
    );

    await userEvent.type(
      screen.getByRole('textbox', { name: 'Amazon wishlist link' }),
      'https://www.amazon.fr/hz/wishlist/ls/30ZXIJBCBMCMS?ref_=wl_share'
    );
    await userEvent.click(screen.getByRole('button', { name: 'Import' }));

    expect(importAmazonWishlist.mock.calls[0][1].get('url')).toBe(
      'https://www.amazon.fr/hz/wishlist/ls/30ZXIJBCBMCMS?ref_=wl_share'
    );
    expect(await screen.findByText('Gifts imported: 12')).toBeInTheDocument();
  });

  it('explains why an Amazon import failed', async () => {
    const importAmazonWishlist = vi.fn(async () => ({
      errorKey: 'This is not an Amazon wishlist link' as const,
      importedGiftCount: null,
    }));
    render(
      <WishlistsProvider
        wishlists={[{ id: 3, ownerId: 1, title: 'Christmas 2026' }]}
      >
        <GiftsProvider importAmazonWishlist={importAmazonWishlist}>
          <OwnerWishlist wishlistId={3} />
        </GiftsProvider>
      </WishlistsProvider>
    );

    await userEvent.type(
      screen.getByRole('textbox', { name: 'Amazon wishlist link' }),
      'https://www.fnac.com/a17150452/Dingo-Disc-Jeu-de-societe'
    );
    await userEvent.click(screen.getByRole('button', { name: 'Import' }));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'This is not an Amazon wishlist link'
    );
  });

  it('deletes a gift', async () => {
    const deleteGift = vi.fn(async () => {});
    render(
      <WishlistsProvider
        wishlists={[{ id: 3, ownerId: 1, title: 'Christmas 2026' }]}
      >
        <GiftsProvider
          deleteGift={deleteGift}
          gifts={[
            {
              id: 7,
              note: null,
              price: null,
              title: 'LEGO Icons Flower Bouquet',
              url: null,
              wishlistId: 3,
            },
          ]}
        >
          <OwnerWishlist wishlistId={3} />
        </GiftsProvider>
      </WishlistsProvider>
    );

    await userEvent.click(screen.getByRole('button', { name: 'Delete' }));

    expect(deleteGift).toHaveBeenCalledWith(7, expect.any(FormData));
  });

  it('deletes the wishlist', async () => {
    const deleteWishlist = vi.fn(async () => {});
    render(
      <WishlistsProvider
        deleteWishlist={deleteWishlist}
        wishlists={[{ id: 3, ownerId: 1, title: 'Christmas 2026' }]}
      >
        <OwnerWishlist wishlistId={3} />
      </WishlistsProvider>
    );

    await userEvent.click(
      screen.getByRole('button', { name: 'Delete this list' })
    );

    expect(deleteWishlist).toHaveBeenCalledWith(3, expect.any(FormData));
  });
});
