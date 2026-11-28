'use client';

import { PageTitle } from '@/components/PageTitle';
import { SidebarLayout } from '@/components/SidebarLayout';
import { AddGiftForm } from '@/gifts/components/AddGiftForm';
import { DeleteGiftButton } from '@/gifts/components/DeleteGiftButton';
import { GiftDetails } from '@/gifts/components/GiftDetails';
import { ImportAmazonWishlistForm } from '@/gifts/components/ImportAmazonWishlistForm';
import { useWishlistGifts } from '@/gifts/GiftsProvider';
import { sortGifts } from '@/gifts/utils/sortGifts';
import { useTranslate } from '@/i18n/useTranslate';
import { DeleteWishlistButton } from '@/wishlists/components/DeleteWishlistButton';
import { ShareLinkButton } from '@/wishlists/components/ShareLinkButton';
import { GiftList, GiftListItem } from '@/wishlists/page/components/GiftList';
import { GiftListToolbar } from '@/wishlists/page/components/GiftListToolbar';
import { useGiftListDisplay } from '@/wishlists/page/useGiftListDisplay';
import { useWishlist } from '@/wishlists/WishlistsProvider';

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
            <GiftListItem key={gift.id}>
              <GiftDetails gift={gift} />
              <DeleteGiftButton giftId={gift.id} />
            </GiftListItem>
          ))}
        </GiftList>
      </SidebarLayout>
    </div>
  );
}
