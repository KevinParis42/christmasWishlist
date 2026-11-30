import { render, screen, within } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { Provider as GiftsProvider } from '@/frontend/gifts/Provider';
import { Provider as GroupsProvider } from '@/frontend/groups/Provider';
import { Provider as UsersProvider } from '@/frontend/users/Provider';
import { Owner } from '@/frontend/wishlists/PageLoader/Owner';
import { Provider as WishlistsProvider } from '@/frontend/wishlists/Provider';
import type { RenameFormState } from '@/shared/wishlists/types';

function getDisplayedGiftTitles() {
  return screen
    .getAllByRole('listitem')
    .map((item) => within(item).getByRole('link').textContent);
}

describe('Owner', () => {
  it('links back to the group and shows the gifts with no purchase action or status', () => {
    render(
      <GroupsProvider
        groups={[
          {
            creatorId: 1,
            id: 1,
            inviteToken: 'kT3vQ9xLm2RfA7pZc8WbN1yHd4GsJ6eU',
            memberCount: 3,
            name: 'Noël famille Paris 2026',
          },
        ]}
      >
        <UsersProvider
          currentUser={{ displayName: 'Léa', id: 1 }}
          users={[{ displayName: 'Léa', id: 1 }]}
        >
          <WishlistsProvider
            wishlists={[
              { groupId: 1, id: 3, ownerId: 1, title: 'Christmas 2026' },
            ]}
          >
            <GiftsProvider
              gifts={[
                {
                  currency: 'EUR',
                  id: 7,
                  imageUrl: null,
                  note: 'The 10280 model',
                  price: 49.99,
                  title: 'LEGO Icons Flower Bouquet',
                  url: 'https://www.lego.com/en-gb/product/flower-bouquet-10280',
                  wishlistId: 3,
                },
              ]}
            >
              <Owner wishlistId={3} />
            </GiftsProvider>
          </WishlistsProvider>
        </UsersProvider>
      </GroupsProvider>
    );

    expect(
      screen.getByRole('link', { name: 'Back to Noël famille Paris 2026' })
    ).toHaveAttribute('href', '/groups/1');
    expect(
      screen.getByRole('heading', { name: 'Christmas 2026' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'LEGO Icons Flower Bouquet' })
    ).toBeInTheDocument();
    expect(screen.getByText('The 10280 model')).toBeInTheDocument();
    expect(screen.queryByText(/Bought/)).not.toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: "I'll buy it" })
    ).not.toBeInTheDocument();
  });

  it('shows the picture of a gift', () => {
    render(
      <WishlistsProvider
        wishlists={[{ groupId: 1, id: 3, ownerId: 1, title: 'Christmas 2026' }]}
      >
        <GiftsProvider
          gifts={[
            {
              currency: 'EUR',
              id: 7,
              imageUrl:
                'https://m.media-amazon.com/images/I/51f5CPSUZwL._SS220_.jpg',
              note: null,
              price: 25.99,
              title: "Dingo Disc, Jeu d'équilibre et de dextérité",
              url: 'https://www.amazon.fr/dp/B0FWRWT95X',
              wishlistId: 3,
            },
          ]}
        >
          <Owner wishlistId={3} />
        </GiftsProvider>
      </WishlistsProvider>
    );

    expect(
      screen.getByRole('img', {
        name: "Dingo Disc, Jeu d'équilibre et de dextérité",
      })
    ).toHaveAttribute(
      'src',
      'https://m.media-amazon.com/images/I/51f5CPSUZwL._SS220_.jpg'
    );
  });

  it('adds a gift with a picture from the form', async () => {
    const addGift = vi.fn(async (_formData: FormData) => {});
    render(
      <WishlistsProvider
        wishlists={[{ groupId: 1, id: 3, ownerId: 1, title: 'Christmas 2026' }]}
      >
        <GiftsProvider addGift={addGift}>
          <Owner wishlistId={3} />
        </GiftsProvider>
      </WishlistsProvider>
    );

    await userEvent.type(
      screen.getByRole('textbox', { name: 'Gift' }),
      "Dingo Disc, Jeu d'équilibre et de dextérité"
    );
    await userEvent.type(
      screen.getByRole('textbox', { name: 'Picture link (optional)' }),
      'https://m.media-amazon.com/images/I/51f5CPSUZwL._SS220_.jpg'
    );
    await userEvent.click(screen.getByRole('button', { name: 'Add' }));

    expect(addGift.mock.calls[0][0].get('imageUrl')).toBe(
      'https://m.media-amazon.com/images/I/51f5CPSUZwL._SS220_.jpg'
    );
  });

  it('adds a gift with a price in a chosen currency', async () => {
    const addGift = vi.fn(async (_formData: FormData) => {});
    render(
      <WishlistsProvider
        wishlists={[{ groupId: 1, id: 3, ownerId: 1, title: 'Christmas 2026' }]}
      >
        <GiftsProvider addGift={addGift}>
          <Owner wishlistId={3} />
        </GiftsProvider>
      </WishlistsProvider>
    );

    await userEvent.type(
      screen.getByRole('textbox', { name: 'Gift' }),
      'Sony WH-1000XM5 headphones'
    );
    expect(screen.getByRole('combobox', { name: 'Currency' })).toHaveValue(
      'EUR'
    );
    await userEvent.type(
      screen.getByRole('spinbutton', { name: 'Indicative price (optional)' }),
      '399.99'
    );
    await userEvent.selectOptions(
      screen.getByRole('combobox', { name: 'Currency' }),
      'USD'
    );
    await userEvent.click(screen.getByRole('button', { name: 'Add' }));

    expect(addGift.mock.calls[0][0].get('price')).toBe('399.99');
    expect(addGift.mock.calls[0][0].get('currency')).toBe('USD');
  });

  it('shows the price of a gift in its currency', () => {
    render(
      <WishlistsProvider
        wishlists={[{ groupId: 1, id: 3, ownerId: 1, title: 'Christmas 2026' }]}
      >
        <GiftsProvider
          gifts={[
            {
              currency: 'USD',
              id: 6,
              imageUrl: null,
              note: null,
              price: 399.99,
              title: 'Sony WH-1000XM5 headphones',
              url: 'https://electronics.sony.com/audio/headphones/headband/p/wh1000xm5-b',
              wishlistId: 3,
            },
          ]}
        >
          <Owner wishlistId={3} />
        </GiftsProvider>
      </WishlistsProvider>
    );

    expect(screen.getByText('Indicative price: $399.99')).toBeInTheDocument();
  });

  it('adds a gift from the form', async () => {
    const addGift = vi.fn(async (_formData: FormData) => {});
    render(
      <WishlistsProvider
        wishlists={[{ groupId: 1, id: 3, ownerId: 1, title: 'Christmas 2026' }]}
      >
        <GiftsProvider addGift={addGift}>
          <Owner wishlistId={3} />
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

  it('imports an Amazon wishlist and tells how many gifts were added or completed', async () => {
    const importAmazonWishlist = vi.fn(
      async (_previousState: unknown, _formData: FormData) => ({
        completedGiftCount: 24,
        errorKey: null,
        importedGiftCount: 12,
      })
    );
    render(
      <WishlistsProvider
        wishlists={[{ groupId: 1, id: 3, ownerId: 1, title: 'Christmas 2026' }]}
      >
        <GiftsProvider importAmazonWishlist={importAmazonWishlist}>
          <Owner wishlistId={3} />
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
    expect(
      screen.getByText('Existing gifts completed with a price or picture: 24')
    ).toBeInTheDocument();
  });

  it('explains why an Amazon import failed', async () => {
    const importAmazonWishlist = vi.fn(async () => ({
      completedGiftCount: null,
      errorKey: 'This is not an Amazon wishlist link' as const,
      importedGiftCount: null,
    }));
    render(
      <WishlistsProvider
        wishlists={[{ groupId: 1, id: 3, ownerId: 1, title: 'Christmas 2026' }]}
      >
        <GiftsProvider importAmazonWishlist={importAmazonWishlist}>
          <Owner wishlistId={3} />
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

  it('shows the gifts as a grid, cheapest first, by default', () => {
    render(
      <WishlistsProvider
        wishlists={[{ groupId: 1, id: 3, ownerId: 1, title: 'Christmas 2026' }]}
      >
        <GiftsProvider
          gifts={[
            {
              currency: 'EUR',
              id: 7,
              imageUrl: null,
              note: null,
              price: 49.99,
              title: 'LEGO Icons Flower Bouquet',
              url: 'https://www.lego.com/en-gb/product/flower-bouquet-10280',
              wishlistId: 3,
            },
            {
              currency: 'EUR',
              id: 8,
              imageUrl: null,
              note: null,
              price: 25.99,
              title: "Dingo Disc, Jeu d'équilibre et de dextérité",
              url: 'https://www.amazon.fr/dp/B0FWRWT95X',
              wishlistId: 3,
            },
          ]}
        >
          <Owner wishlistId={3} />
        </GiftsProvider>
      </WishlistsProvider>
    );

    expect(getDisplayedGiftTitles()).toEqual([
      "Dingo Disc, Jeu d'équilibre et de dextérité ↗",
      'LEGO Icons Flower Bouquet ↗',
    ]);
    expect(
      screen.getByRole('link', { name: 'Price: low to high' })
    ).toHaveAttribute('aria-current', 'true');
    expect(screen.getByRole('link', { name: 'Grid' })).toHaveAttribute(
      'aria-current',
      'true'
    );
  });

  it('lists the newest gifts first when the URL asks for it', () => {
    window.history.replaceState(null, '', '/wishlists/3?sort=newest');
    render(
      <WishlistsProvider
        wishlists={[{ groupId: 1, id: 3, ownerId: 1, title: 'Christmas 2026' }]}
      >
        <GiftsProvider
          gifts={[
            {
              currency: 'EUR',
              id: 7,
              imageUrl: null,
              note: null,
              price: 49.99,
              title: 'LEGO Icons Flower Bouquet',
              url: 'https://www.lego.com/en-gb/product/flower-bouquet-10280',
              wishlistId: 3,
            },
            {
              currency: 'EUR',
              id: 8,
              imageUrl: null,
              note: null,
              price: 25.99,
              title: "Dingo Disc, Jeu d'équilibre et de dextérité",
              url: 'https://www.amazon.fr/dp/B0FWRWT95X',
              wishlistId: 3,
            },
          ]}
        >
          <Owner wishlistId={3} />
        </GiftsProvider>
      </WishlistsProvider>
    );

    expect(getDisplayedGiftTitles()).toEqual([
      "Dingo Disc, Jeu d'équilibre et de dextérité ↗",
      'LEGO Icons Flower Bouquet ↗',
    ]);
  });

  it('sorts the gifts by price, the ones without a price last', () => {
    window.history.replaceState(null, '', '/wishlists/3?sort=price-ascending');
    render(
      <WishlistsProvider
        wishlists={[{ groupId: 1, id: 3, ownerId: 1, title: 'Christmas 2026' }]}
      >
        <GiftsProvider
          gifts={[
            {
              currency: 'EUR',
              id: 6,
              imageUrl: null,
              note: null,
              price: null,
              title: 'Sony WH-1000XM5 headphones',
              url: 'https://electronics.sony.com/audio/headphones/headband/p/wh1000xm5-b',
              wishlistId: 3,
            },
            {
              currency: 'EUR',
              id: 7,
              imageUrl: null,
              note: null,
              price: 49.99,
              title: 'LEGO Icons Flower Bouquet',
              url: 'https://www.lego.com/en-gb/product/flower-bouquet-10280',
              wishlistId: 3,
            },
            {
              currency: 'EUR',
              id: 8,
              imageUrl: null,
              note: null,
              price: 25.99,
              title: "Dingo Disc, Jeu d'équilibre et de dextérité",
              url: 'https://www.amazon.fr/dp/B0FWRWT95X',
              wishlistId: 3,
            },
          ]}
        >
          <Owner wishlistId={3} />
        </GiftsProvider>
      </WishlistsProvider>
    );

    expect(getDisplayedGiftTitles()).toEqual([
      "Dingo Disc, Jeu d'équilibre et de dextérité ↗",
      'LEGO Icons Flower Bouquet ↗',
      'Sony WH-1000XM5 headphones ↗',
    ]);
  });

  it('sorts the gifts by decreasing price, the ones without a price last', () => {
    window.history.replaceState(null, '', '/wishlists/3?sort=price-descending');
    render(
      <WishlistsProvider
        wishlists={[{ groupId: 1, id: 3, ownerId: 1, title: 'Christmas 2026' }]}
      >
        <GiftsProvider
          gifts={[
            {
              currency: 'EUR',
              id: 6,
              imageUrl: null,
              note: null,
              price: null,
              title: 'Sony WH-1000XM5 headphones',
              url: 'https://electronics.sony.com/audio/headphones/headband/p/wh1000xm5-b',
              wishlistId: 3,
            },
            {
              currency: 'EUR',
              id: 7,
              imageUrl: null,
              note: null,
              price: 25.99,
              title: "Dingo Disc, Jeu d'équilibre et de dextérité",
              url: 'https://www.amazon.fr/dp/B0FWRWT95X',
              wishlistId: 3,
            },
            {
              currency: 'EUR',
              id: 8,
              imageUrl: null,
              note: null,
              price: 1199,
              title: 'Apple iPad Air 13 pouces (M3)',
              url: 'https://www.apple.com/fr/shop/buy-ipad/ipad-air',
              wishlistId: 3,
            },
          ]}
        >
          <Owner wishlistId={3} />
        </GiftsProvider>
      </WishlistsProvider>
    );

    expect(getDisplayedGiftTitles()).toEqual([
      'Apple iPad Air 13 pouces (M3) ↗',
      "Dingo Disc, Jeu d'équilibre et de dextérité ↗",
      'Sony WH-1000XM5 headphones ↗',
    ]);
  });

  it('offers the default layout and sort first', () => {
    render(
      <WishlistsProvider
        wishlists={[{ groupId: 1, id: 3, ownerId: 1, title: 'Christmas 2026' }]}
      >
        <Owner wishlistId={3} />
      </WishlistsProvider>
    );

    expect(
      within(screen.getByRole('navigation', { name: 'Layout' }))
        .getAllByRole('link')
        .map((link) => link.textContent)
    ).toEqual(['Grid', 'List']);
    expect(
      within(screen.getByRole('navigation', { name: 'Sort' }))
        .getAllByRole('link')
        .map((link) => link.textContent)
    ).toEqual([
      'Price: low to high',
      'Price: high to low',
      'Oldest first',
      'Newest first',
    ]);
  });

  it('switches to the list view and keeps the chosen sort', () => {
    window.history.replaceState(null, '', '/wishlists/3?view=list&sort=newest');
    render(
      <WishlistsProvider
        wishlists={[{ groupId: 1, id: 3, ownerId: 1, title: 'Christmas 2026' }]}
      >
        <Owner wishlistId={3} />
      </WishlistsProvider>
    );

    expect(screen.getByRole('link', { name: 'List' })).toHaveAttribute(
      'aria-current',
      'true'
    );
    expect(screen.getByRole('link', { name: 'Grid' })).toHaveAttribute(
      'href',
      '?sort=newest'
    );
    expect(
      screen.getByRole('link', { name: 'Price: low to high' })
    ).toHaveAttribute('href', '?view=list');
    expect(screen.getByRole('link', { name: 'Oldest first' })).toHaveAttribute(
      'href',
      '?view=list&sort=oldest'
    );
  });

  it('edits a gift in place', async () => {
    const updateGift = vi.fn(
      async (_giftId: number, _formData: FormData) => {}
    );
    render(
      <WishlistsProvider
        wishlists={[{ groupId: 1, id: 3, ownerId: 1, title: 'Christmas 2026' }]}
      >
        <GiftsProvider
          gifts={[
            {
              currency: 'EUR',
              id: 7,
              imageUrl: null,
              note: null,
              price: 49.99,
              title: 'LEGO Icons Flower Bouquet',
              url: 'https://www.lego.com/en-gb/product/flower-bouquet-10280',
              wishlistId: 3,
            },
          ]}
          updateGift={updateGift}
        >
          <Owner wishlistId={3} />
        </GiftsProvider>
      </WishlistsProvider>
    );

    await userEvent.click(screen.getByRole('button', { name: 'Edit' }));
    const giftCard = screen.getByRole('listitem');
    expect(within(giftCard).getByRole('textbox', { name: 'Gift' })).toHaveValue(
      'LEGO Icons Flower Bouquet'
    );
    await userEvent.clear(
      within(giftCard).getByRole('textbox', { name: 'Gift' })
    );
    await userEvent.type(
      within(giftCard).getByRole('textbox', { name: 'Gift' }),
      'LEGO Icons Bouquet of Roses'
    );
    await userEvent.click(
      within(giftCard).getByRole('button', { name: 'Save' })
    );

    expect(updateGift.mock.calls[0][0]).toBe(7);
    expect(updateGift.mock.calls[0][1].get('title')).toBe(
      'LEGO Icons Bouquet of Roses'
    );
    expect(updateGift.mock.calls[0][1].get('price')).toBe('49.99');
    expect(
      await screen.findByRole('button', { name: 'Edit' })
    ).toBeInTheDocument();
  });

  it('cancels the edit of a gift', async () => {
    const updateGift = vi.fn(async () => {});
    render(
      <WishlistsProvider
        wishlists={[{ groupId: 1, id: 3, ownerId: 1, title: 'Christmas 2026' }]}
      >
        <GiftsProvider
          gifts={[
            {
              currency: 'EUR',
              id: 7,
              imageUrl: null,
              note: null,
              price: 49.99,
              title: 'LEGO Icons Flower Bouquet',
              url: 'https://www.lego.com/en-gb/product/flower-bouquet-10280',
              wishlistId: 3,
            },
          ]}
          updateGift={updateGift}
        >
          <Owner wishlistId={3} />
        </GiftsProvider>
      </WishlistsProvider>
    );

    await userEvent.click(screen.getByRole('button', { name: 'Edit' }));
    await userEvent.click(screen.getByRole('button', { name: 'Cancel' }));

    expect(updateGift).not.toHaveBeenCalled();
    expect(
      screen.getByRole('link', { name: 'LEGO Icons Flower Bouquet' })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: 'Save' })
    ).not.toBeInTheDocument();
  });

  it('deletes a gift', async () => {
    const deleteGift = vi.fn(async () => {});
    render(
      <WishlistsProvider
        wishlists={[{ groupId: 1, id: 3, ownerId: 1, title: 'Christmas 2026' }]}
      >
        <GiftsProvider
          deleteGift={deleteGift}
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
          ]}
        >
          <Owner wishlistId={3} />
        </GiftsProvider>
      </WishlistsProvider>
    );

    await userEvent.click(screen.getByRole('button', { name: 'Delete' }));

    expect(deleteGift).toHaveBeenCalledWith(7, expect.any(FormData));
  });

  it('renames the wishlist, and keeps the form open with a message when it fails', async () => {
    const renameWishlist = vi
      .fn(
        async (
          _wishlistId: number,
          _formData: FormData
        ): Promise<RenameFormState> => ({ errorKey: null })
      )
      .mockRejectedValueOnce(new Error('You must be logged in'))
      .mockResolvedValueOnce({ errorKey: 'A list needs a name' });
    render(
      <WishlistsProvider
        renameWishlist={renameWishlist}
        wishlists={[{ groupId: 1, id: 3, ownerId: 1, title: 'Christmas 2026' }]}
      >
        <Owner wishlistId={3} />
      </WishlistsProvider>
    );

    await userEvent.click(screen.getByRole('button', { name: 'Rename' }));
    expect(screen.getByRole('textbox', { name: 'List name' })).toHaveValue(
      'Christmas 2026'
    );
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Something went wrong, please try again'
    );
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'A list needs a name'
    );
    await userEvent.clear(screen.getByRole('textbox', { name: 'List name' }));
    await userEvent.type(
      screen.getByRole('textbox', { name: 'List name' }),
      'Noël chez Mamie'
    );
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));

    expect(renameWishlist.mock.calls[2][0]).toBe(3);
    expect(renameWishlist.mock.calls[2][1].get('title')).toBe(
      'Noël chez Mamie'
    );
    expect(
      await screen.findByRole('button', { name: 'Rename' })
    ).toBeInTheDocument();
  });

  it('deletes the wishlist', async () => {
    const deleteWishlist = vi.fn(async () => {});
    render(
      <WishlistsProvider
        deleteWishlist={deleteWishlist}
        wishlists={[{ groupId: 1, id: 3, ownerId: 1, title: 'Christmas 2026' }]}
      >
        <Owner wishlistId={3} />
      </WishlistsProvider>
    );

    await userEvent.click(
      screen.getByRole('button', { name: 'Delete this list' })
    );

    expect(deleteWishlist).toHaveBeenCalledWith(3, expect.any(FormData));
  });
});
