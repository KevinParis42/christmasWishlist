'use client';

import { PageTitle } from '@/frontend/components/PageTitle';
import { SidebarLayout } from '@/frontend/components/SidebarLayout';
import { AddGiftForm } from '@/frontend/gifts/components/AddGiftForm';
import { ImportAmazonWishlistForm } from '@/frontend/gifts/components/ImportAmazonWishlistForm';
import { useWishlistGifts } from '@/frontend/gifts/GiftsProvider';
import { sortGifts } from '@/frontend/gifts/utils/sortGifts';
import { useTranslate } from '@/frontend/i18n/useTranslate';
import { DeleteWishlistButton } from '@/frontend/wishlists/components/DeleteWishlistButton';
import { ShareLinkButton } from '@/frontend/wishlists/components/ShareLinkButton';
import { GiftList } from '@/frontend/wishlists/page/components/GiftList';
import { GiftListToolbar } from '@/frontend/wishlists/page/components/GiftListToolbar';
import { OwnerGiftListItem } from '@/frontend/wishlists/page/components/OwnerGiftListItem';
import { useGiftListDisplay } from '@/frontend/wishlists/page/useGiftListDisplay';
import { useWishlist } from '@/frontend/wishlists/WishlistsProvider';

export function OwnerWishlist({ wishlistId }: { wishlistId: number }) {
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
          <PageTitle>{wishlist.title}</PageTitle>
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
            <ImportAmazonWishlistForm />
            <DeleteWishlistButton wishlistId={wishlist.id} />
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
            <OwnerGiftListItem gift={gift} key={gift.id} />
          ))}
        </GiftList>
      </SidebarLayout>
    </div>
  );
}
