'use client';

import { AddGiftForm } from '@/gifts/components/AddGiftForm';
import { DeleteGiftButton } from '@/gifts/components/DeleteGiftButton';
import { GiftDetails } from '@/gifts/components/GiftDetails';
import { ImportAmazonWishlistForm } from '@/gifts/components/ImportAmazonWishlistForm';
import { useWishlistGifts } from '@/gifts/GiftsProvider';
import { sortGifts } from '@/gifts/utils/sortGifts';
import { useTranslate } from '@/i18n/useTranslate';
import { GiftList, GiftListItem } from '@/wishlistPage/components/GiftList';
import { GiftListToolbar } from '@/wishlistPage/components/GiftListToolbar';
import { useGiftListDisplay } from '@/wishlistPage/useGiftListDisplay';
import { DeleteWishlistButton } from '@/wishlists/components/DeleteWishlistButton';
import { ShareLinkButton } from '@/wishlists/components/ShareLinkButton';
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
          <h1 className="text-2xl font-semibold">{wishlist.title}</h1>
          <p className="text-sm text-zinc-500">
            {translate(
              'Your list. What your loved ones buy stays a surprise 🤫'
            )}
          </p>
        </div>
        <ShareLinkButton />
      </header>
      {gifts.length === 0 && (
        <p className="text-sm text-zinc-500">
          {translate('No gifts yet. Add your first wish below.')}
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
      <AddGiftForm />
      <ImportAmazonWishlistForm />
      <DeleteWishlistButton wishlistId={wishlist.id} />
    </div>
  );
}
