'use client';

import { useWishlistGifts } from '@/frontend/gifts/Provider';
import { useTranslate } from '@/frontend/i18n/hooks/useTranslate';
import { GiftList } from '@/frontend/wishlists/PageLoader/GiftList';
import { GiftListToolbar } from '@/frontend/wishlists/PageLoader/GiftListToolbar';
import { useGiftListDisplay } from '@/frontend/wishlists/PageLoader/hooks/useGiftListDisplay';
import { AddGiftForm } from '@/frontend/wishlists/PageLoader/Owner/AddGiftForm';
import { DeleteButton } from '@/frontend/wishlists/PageLoader/Owner/DeleteButton';
import { GiftListItem } from '@/frontend/wishlists/PageLoader/Owner/GiftListItem';
import { ImportAmazonForm } from '@/frontend/wishlists/PageLoader/Owner/ImportAmazonForm';
import { ShareLinkButton } from '@/frontend/wishlists/PageLoader/Owner/ShareLinkButton';
import { Title } from '@/frontend/wishlists/PageLoader/Title';
import { sortGifts } from '@/frontend/wishlists/PageLoader/utils/sortGifts';
import { useWishlist } from '@/frontend/wishlists/Provider';
import { SidebarLayout } from '@/frontend/wishlists/SidebarLayout';

export function Owner({ wishlistId }: { wishlistId: number }) {
  const translate = useTranslate();
  const wishlist = useWishlist(wishlistId);
  const { sort, view } = useGiftListDisplay();
  const gifts = sortGifts(useWishlistGifts(wishlistId), sort);
  if (!wishlist) {
    return null;
  }

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Title>{wishlist.title}</Title>
          <p className="text-sm text-pine-muted">
            {translate(
              'Your list. What your loved ones buy stays a surprise 🤫'
            )}
          </p>
        </div>
        <ShareLinkButton />
      </header>
      <SidebarLayout
        sidebar={
          <>
            <AddGiftForm />
            <ImportAmazonForm />
            <DeleteButton wishlistId={wishlist.id} />
          </>
        }
      >
        {gifts.length === 0 && (
          <p className="text-sm text-pine-muted">
            {translate('No gifts yet: add your first wish!')}
          </p>
        )}
        <GiftListToolbar />
        <GiftList view={view}>
          {gifts.map((gift) => (
            <GiftListItem gift={gift} key={gift.id} />
          ))}
        </GiftList>
      </SidebarLayout>
    </div>
  );
}
