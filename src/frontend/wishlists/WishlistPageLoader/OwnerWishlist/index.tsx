'use client';

import { useWishlistGifts } from '@/frontend/gifts/GiftsProvider';
import { useTranslate } from '@/frontend/i18n/useTranslate';
import { SidebarLayout } from '@/frontend/wishlists/SidebarLayout';
import { GiftList } from '@/frontend/wishlists/WishlistPageLoader/GiftList';
import { GiftListToolbar } from '@/frontend/wishlists/WishlistPageLoader/GiftListToolbar';
import { AddGiftForm } from '@/frontend/wishlists/WishlistPageLoader/OwnerWishlist/AddGiftForm';
import { DeleteWishlistButton } from '@/frontend/wishlists/WishlistPageLoader/OwnerWishlist/DeleteWishlistButton';
import { ImportAmazonWishlistForm } from '@/frontend/wishlists/WishlistPageLoader/OwnerWishlist/ImportAmazonWishlistForm';
import { OwnerGiftListItem } from '@/frontend/wishlists/WishlistPageLoader/OwnerWishlist/OwnerGiftListItem';
import { ShareLinkButton } from '@/frontend/wishlists/WishlistPageLoader/OwnerWishlist/ShareLinkButton';
import { PageTitle } from '@/frontend/wishlists/WishlistPageLoader/PageTitle';
import { useGiftListDisplay } from '@/frontend/wishlists/WishlistPageLoader/useGiftListDisplay';
import { sortGifts } from '@/frontend/wishlists/WishlistPageLoader/utils/sortGifts';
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
