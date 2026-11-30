import { render, screen, within } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { Provider as GiftsProvider } from '@/frontend/gifts/Provider';
import { Provider as GroupsProvider } from '@/frontend/groups/Provider';
import { LanguageProvider } from '@/frontend/i18n/LanguageProvider';
import { Provider as PurchasesProvider } from '@/frontend/purchases/Provider';
import { Provider as UsersProvider } from '@/frontend/users/Provider';
import { Visitor } from '@/frontend/wishlists/PageLoader/Visitor';
import { Provider as WishlistsProvider } from '@/frontend/wishlists/Provider';

describe('Visitor', () => {
  it('links back to the group and lets a visitor buy an available gift', async () => {
    const buyGift = vi.fn(async () => {});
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
          currentUser={{ displayName: 'Tom', id: 2 }}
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
                  note: null,
                  price: 49.99,
                  title: 'LEGO Icons Flower Bouquet',
                  url: 'https://www.lego.com/en-gb/product/flower-bouquet-10280',
                  wishlistId: 3,
                },
              ]}
            >
              <PurchasesProvider buyGift={buyGift}>
                <Visitor wishlistId={3} />
              </PurchasesProvider>
            </GiftsProvider>
          </WishlistsProvider>
        </UsersProvider>
      </GroupsProvider>
    );

    expect(
      screen.getByRole('link', { name: 'Back to Noël famille Paris 2026' })
    ).toHaveAttribute('href', '/groups/1');
    expect(
      screen.getByText("Léa's list. Léa can't see which gifts are bought.")
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'LEGO Icons Flower Bouquet' })
    ).toHaveAttribute(
      'href',
      'https://www.lego.com/en-gb/product/flower-bouquet-10280'
    );
    expect(screen.getByText('Indicative price: €49.99')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: "I'll buy it" }));

    expect(buyGift).toHaveBeenCalledWith(7, expect.any(FormData));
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
                note: null,
                price: null,
                title: 'LEGO Icons Flower Bouquet',
                url: null,
                wishlistId: 3,
              },
            ]}
          >
            <PurchasesProvider
              purchases={[{ buyerIds: [4], giftId: 7, requiredBuyerCount: 1 }]}
            >
              <Visitor wishlistId={3} />
            </PurchasesProvider>
          </GiftsProvider>
        </WishlistsProvider>
      </UsersProvider>
    );

    expect(screen.getByText('Bought by Inès')).toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('marks the picture of a bought gift and stops linking to its shop, not for an available one', () => {
    render(
      <UsersProvider
        currentUser={{ displayName: 'Tom', id: 2 }}
        users={[
          { displayName: 'Léa', id: 1 },
          { displayName: 'Inès', id: 4 },
        ]}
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
                imageUrl:
                  'https://m.media-amazon.com/images/I/51f5CPSUZwL._SS220_.jpg',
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
                price: 49.99,
                title: 'LEGO Icons Flower Bouquet',
                url: 'https://www.lego.com/en-gb/product/flower-bouquet-10280',
                wishlistId: 3,
              },
            ]}
          >
            <PurchasesProvider
              purchases={[{ buyerIds: [4], giftId: 7, requiredBuyerCount: 1 }]}
            >
              <Visitor wishlistId={3} />
            </PurchasesProvider>
          </GiftsProvider>
        </WishlistsProvider>
      </UsersProvider>
    );

    expect(screen.getAllByRole('img', { name: 'Already bought' })).toHaveLength(
      1
    );
    expect(
      screen.getByText("Dingo Disc, Jeu d'équilibre et de dextérité")
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('link', {
        name: "Dingo Disc, Jeu d'équilibre et de dextérité",
      })
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'LEGO Icons Flower Bouquet' })
    ).toHaveAttribute(
      'href',
      'https://www.lego.com/en-gb/product/flower-bouquet-10280'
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
                note: null,
                price: null,
                title: 'LEGO Icons Flower Bouquet',
                url: null,
                wishlistId: 3,
              },
            ]}
          >
            <PurchasesProvider
              purchases={[{ buyerIds: [4], giftId: 7, requiredBuyerCount: 1 }]}
            >
              <Visitor wishlistId={3} />
            </PurchasesProvider>
          </GiftsProvider>
        </WishlistsProvider>
      </UsersProvider>
    );

    expect(
      screen.getByRole('img', { name: 'Already bought' })
    ).toBeInTheDocument();
  });

  it('lets the buyer cancel their purchase', async () => {
    const leavePurchase = vi.fn(async () => {});
    render(
      <UsersProvider
        currentUser={{ displayName: 'Tom', id: 2 }}
        users={[
          { displayName: 'Léa', id: 1 },
          { displayName: 'Tom', id: 2 },
        ]}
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
                note: null,
                price: null,
                title: 'LEGO Icons Flower Bouquet',
                url: null,
                wishlistId: 3,
              },
            ]}
          >
            <PurchasesProvider
              leavePurchase={leavePurchase}
              purchases={[{ buyerIds: [2], giftId: 7, requiredBuyerCount: 1 }]}
            >
              <Visitor wishlistId={3} />
            </PurchasesProvider>
          </GiftsProvider>
        </WishlistsProvider>
      </UsersProvider>
    );

    expect(screen.getByText('You bought it')).toBeInTheDocument();

    await userEvent.click(
      screen.getByRole('button', { name: 'Cancel my purchase' })
    );

    expect(leavePurchase).toHaveBeenCalledWith(7, expect.any(FormData));
  });

  it('shows the back link and the purchase status in french', () => {
    render(
      <LanguageProvider language="fr">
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
            currentUser={{ displayName: 'Tom', id: 2 }}
            users={[
              { displayName: 'Léa', id: 1 },
              { displayName: 'Inès', id: 4 },
            ]}
          >
            <WishlistsProvider
              wishlists={[
                { groupId: 1, id: 3, ownerId: 1, title: 'Noël 2026' },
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
                    title: 'LEGO Icons Bouquet de fleurs',
                    url: null,
                    wishlistId: 3,
                  },
                  {
                    currency: 'EUR',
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
                <PurchasesProvider
                  purchases={[
                    { buyerIds: [4], giftId: 7, requiredBuyerCount: 1 },
                  ]}
                >
                  <Visitor wishlistId={3} />
                </PurchasesProvider>
              </GiftsProvider>
            </WishlistsProvider>
          </UsersProvider>
        </GroupsProvider>
      </LanguageProvider>
    );

    expect(
      screen.getByRole('link', { name: 'Retour à Noël famille Paris 2026' })
    ).toHaveAttribute('href', '/fr/groups/1');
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

  it('proposes to buy a gift together and shows the share per person', async () => {
    const proposeGroupPurchase = vi.fn(
      async (_giftId: number, _formData: FormData) => {}
    );
    render(
      <UsersProvider
        currentUser={{ displayName: 'Tom', id: 2 }}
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
                note: null,
                price: 49.99,
                title: 'LEGO Icons Flower Bouquet',
                url: 'https://www.lego.com/en-gb/product/flower-bouquet-10280',
                wishlistId: 3,
              },
            ]}
          >
            <PurchasesProvider proposeGroupPurchase={proposeGroupPurchase}>
              <Visitor wishlistId={3} />
            </PurchasesProvider>
          </GiftsProvider>
        </WishlistsProvider>
      </UsersProvider>
    );

    await userEvent.click(screen.getByRole('button', { name: 'Buy together' }));
    const dialog = screen.getByRole('dialog', { name: 'Buy together' });
    expect(
      within(dialog).getByText('About €25.00 per person')
    ).toBeInTheDocument();
    await userEvent.clear(
      within(dialog).getByRole('spinbutton', {
        name: 'Number of people, including you',
      })
    );
    await userEvent.type(
      within(dialog).getByRole('spinbutton', {
        name: 'Number of people, including you',
      }),
      '3'
    );
    expect(
      within(dialog).getByText('About €16.66 per person')
    ).toBeInTheDocument();
    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Propose' })
    );

    expect(proposeGroupPurchase.mock.calls[0][0]).toBe(7);
    expect(
      proposeGroupPurchase.mock.calls[0][1].get('requiredBuyerCount')
    ).toBe('3');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('lists the open group purchases at the top and lets a member join', async () => {
    const joinGroupPurchase = vi.fn(async () => {});
    render(
      <UsersProvider
        currentUser={{ displayName: 'Tom', id: 2 }}
        users={[
          { displayName: 'Léa', id: 1 },
          { displayName: 'Inès', id: 4 },
        ]}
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
                note: null,
                price: 49.99,
                title: 'LEGO Icons Flower Bouquet',
                url: 'https://www.lego.com/en-gb/product/flower-bouquet-10280',
                wishlistId: 3,
              },
            ]}
          >
            <PurchasesProvider
              joinGroupPurchase={joinGroupPurchase}
              purchases={[{ buyerIds: [4], giftId: 7, requiredBuyerCount: 3 }]}
            >
              <Visitor wishlistId={3} />
            </PurchasesProvider>
          </GiftsProvider>
        </WishlistsProvider>
      </UsersProvider>
    );

    const proposals = screen.getByRole('region', {
      name: 'Group purchase proposals',
    });
    expect(
      within(proposals).getByText('LEGO Icons Flower Bouquet')
    ).toBeInTheDocument();
    expect(
      within(proposals).getByText('Inès · 1 of 3 people')
    ).toBeInTheDocument();
    expect(
      within(proposals).getByText('About €16.66 per person')
    ).toBeInTheDocument();
    await userEvent.click(
      within(proposals).getByRole('button', { name: 'Join' })
    );

    expect(joinGroupPurchase).toHaveBeenCalledWith(7, expect.any(FormData));
  });

  it('lets a participant leave a group purchase that is not complete', async () => {
    const leavePurchase = vi.fn(async () => {});
    render(
      <UsersProvider
        currentUser={{ displayName: 'Tom', id: 2 }}
        users={[
          { displayName: 'Léa', id: 1 },
          { displayName: 'Tom', id: 2 },
          { displayName: 'Inès', id: 4 },
        ]}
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
                note: null,
                price: 49.99,
                title: 'LEGO Icons Flower Bouquet',
                url: 'https://www.lego.com/en-gb/product/flower-bouquet-10280',
                wishlistId: 3,
              },
            ]}
          >
            <PurchasesProvider
              leavePurchase={leavePurchase}
              purchases={[
                { buyerIds: [4, 2], giftId: 7, requiredBuyerCount: 3 },
              ]}
            >
              <Visitor wishlistId={3} />
            </PurchasesProvider>
          </GiftsProvider>
        </WishlistsProvider>
      </UsersProvider>
    );

    const proposals = screen.getByRole('region', {
      name: 'Group purchase proposals',
    });
    expect(
      within(proposals).getByText('Inès, Tom · 2 of 3 people')
    ).toBeInTheDocument();
    expect(
      within(proposals).queryByRole('button', { name: 'Join' })
    ).not.toBeInTheDocument();
    await userEvent.click(
      within(proposals).getByRole('button', { name: 'Leave' })
    );

    expect(leavePurchase).toHaveBeenCalledWith(7, expect.any(FormData));
  });

  it('shows a complete group purchase as bought, with no way to leave it', () => {
    render(
      <UsersProvider
        currentUser={{ displayName: 'Tom', id: 2 }}
        users={[
          { displayName: 'Léa', id: 1 },
          { displayName: 'Tom', id: 2 },
          { displayName: 'Inès', id: 4 },
        ]}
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
                note: null,
                price: 49.99,
                title: 'LEGO Icons Flower Bouquet',
                url: 'https://www.lego.com/en-gb/product/flower-bouquet-10280',
                wishlistId: 3,
              },
            ]}
          >
            <PurchasesProvider
              purchases={[
                { buyerIds: [4, 2], giftId: 7, requiredBuyerCount: 2 },
              ]}
            >
              <Visitor wishlistId={3} />
            </PurchasesProvider>
          </GiftsProvider>
        </WishlistsProvider>
      </UsersProvider>
    );

    expect(
      screen.queryByRole('region', { name: 'Group purchase proposals' })
    ).not.toBeInTheDocument();
    expect(screen.getByText('You bought it with Inès')).toBeInTheDocument();
    expect(
      screen.getByRole('img', { name: 'Already bought' })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: 'Leave' })
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: 'Cancel my purchase' })
    ).not.toBeInTheDocument();
  });

  it('tells the other members who bought a gift together', () => {
    render(
      <UsersProvider
        currentUser={{ displayName: 'Hugo', id: 5 }}
        users={[
          { displayName: 'Léa', id: 1 },
          { displayName: 'Tom', id: 2 },
          { displayName: 'Inès', id: 4 },
        ]}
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
                note: null,
                price: 49.99,
                title: 'LEGO Icons Flower Bouquet',
                url: 'https://www.lego.com/en-gb/product/flower-bouquet-10280',
                wishlistId: 3,
              },
            ]}
          >
            <PurchasesProvider
              purchases={[
                { buyerIds: [4, 2], giftId: 7, requiredBuyerCount: 2 },
              ]}
            >
              <Visitor wishlistId={3} />
            </PurchasesProvider>
          </GiftsProvider>
        </WishlistsProvider>
      </UsersProvider>
    );

    expect(screen.getByText('Bought by Inès and Tom')).toBeInTheDocument();
  });

  it('still lets a member buy alone a gift with an open group purchase', async () => {
    const buyGift = vi.fn(async () => {});
    render(
      <UsersProvider
        currentUser={{ displayName: 'Tom', id: 2 }}
        users={[
          { displayName: 'Léa', id: 1 },
          { displayName: 'Inès', id: 4 },
        ]}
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
                note: null,
                price: 49.99,
                title: 'LEGO Icons Flower Bouquet',
                url: 'https://www.lego.com/en-gb/product/flower-bouquet-10280',
                wishlistId: 3,
              },
            ]}
          >
            <PurchasesProvider
              buyGift={buyGift}
              purchases={[{ buyerIds: [4], giftId: 7, requiredBuyerCount: 3 }]}
            >
              <Visitor wishlistId={3} />
            </PurchasesProvider>
          </GiftsProvider>
        </WishlistsProvider>
      </UsersProvider>
    );

    expect(screen.getByText('Group purchase: 1 of 3')).toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: 'Buy together' })
    ).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: "I'll buy it" }));

    expect(buyGift).toHaveBeenCalledWith(7, expect.any(FormData));
  });
});
