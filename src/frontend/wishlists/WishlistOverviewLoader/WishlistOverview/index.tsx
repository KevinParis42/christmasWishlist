'use client';

import type { ReactNode } from 'react';

import { useTranslate } from '@/frontend/i18n/useTranslate';
import { Panel } from '@/frontend/Panel';
import { useCurrentUser } from '@/frontend/users/UsersProvider';
import { SidebarLayout } from '@/frontend/wishlists/SidebarLayout';
import { CreateWishlistForm } from '@/frontend/wishlists/WishlistOverviewLoader/WishlistOverview/CreateWishlistForm';
import { WishlistCard } from '@/frontend/wishlists/WishlistOverviewLoader/WishlistOverview/WishlistCard';
import { useWishlists } from '@/frontend/wishlists/WishlistsProvider';

export function WishlistOverview() {
  const translate = useTranslate();
  const currentUser = useCurrentUser();
  const { wishlists } = useWishlists();
  const myWishlists = wishlists.filter(
    (wishlist) => wishlist.ownerId === currentUser?.id
  );
  const otherWishlists = wishlists.filter(
    (wishlist) => wishlist.ownerId !== currentUser?.id
  );

  return (
    <SidebarLayout
      sidebar={
        <Panel title={translate('New list')}>
          <CreateWishlistForm />
        </Panel>
      }
    >
      <WishlistSection headingId="my-wishlists" title={translate('My lists')}>
        {myWishlists.length === 0 && (
          <EmptyMessage>{translate("You don't have a list yet.")}</EmptyMessage>
        )}
        <WishlistGrid>
          {myWishlists.map((wishlist) => (
            <WishlistCard key={wishlist.id} wishlist={wishlist} />
          ))}
        </WishlistGrid>
      </WishlistSection>
      <WishlistSection
        headingId="other-wishlists"
        title={translate("Other people's lists")}
      >
        {otherWishlists.length === 0 && (
          <EmptyMessage>
            {translate('Nobody else has created a list yet.')}
          </EmptyMessage>
        )}
        <WishlistGrid>
          {otherWishlists.map((wishlist) => (
            <WishlistCard key={wishlist.id} wishlist={wishlist} />
          ))}
        </WishlistGrid>
      </WishlistSection>
    </SidebarLayout>
  );
}

function WishlistSection({
  children,
  headingId,
  title,
}: {
  children: ReactNode;
  headingId: string;
  title: string;
}) {
  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-4">
      <h2 className="font-serif text-2xl font-bold" id={headingId}>
        {title}
      </h2>
      {children}
    </section>
  );
}

function WishlistGrid({ children }: { children: ReactNode }) {
  return <ul className="grid gap-3 sm:grid-cols-2">{children}</ul>;
}

function EmptyMessage({ children }: { children: ReactNode }) {
  return <p className="text-sm text-pine-muted">{children}</p>;
}
