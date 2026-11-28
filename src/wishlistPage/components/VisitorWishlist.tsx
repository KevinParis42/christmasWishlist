'use client';

import { GiftDetails } from '@/gifts/components/GiftDetails';
import { useWishlistGifts } from '@/gifts/GiftsProvider';
import { useTranslate } from '@/i18n/useTranslate';
import { useUserDisplayName } from '@/users/UsersProvider';
import { GiftList, GiftListItem } from '@/wishlistPage/components/GiftList';
import { GiftPurchaseControl } from '@/wishlistPage/components/GiftPurchaseControl';
import { useWishlist } from '@/wishlists/WishlistsProvider';

export function VisitorWishlist({ wishlistId }: { wishlistId: number }) {
  const translate = useTranslate();
  const wishlist = useWishlist(wishlistId);
  const gifts = useWishlistGifts(wishlistId);
  const ownerName =
    useUserDisplayName(wishlist?.ownerId ?? null) ?? translate('Someone');
  if (!wishlist) {
    return null;
  }

  return (
    <div className="flex flex-col gap-8">
      <header>
        <h1 className="text-2xl font-semibold">{wishlist.title}</h1>
        <p className="text-sm text-zinc-500">
          {translate(
            "{ownerName}'s list. {ownerName} can't see which gifts are bought.",
            { ownerName }
          )}
        </p>
      </header>
      {gifts.length === 0 && (
        <p className="text-sm text-zinc-500">
          {translate("{ownerName} hasn't added any gift yet.", { ownerName })}
        </p>
      )}
      <GiftList>
        {gifts.map((gift) => (
          <GiftListItem key={gift.id}>
            <GiftDetails gift={gift} />
            <GiftPurchaseControl giftId={gift.id} />
          </GiftListItem>
        ))}
      </GiftList>
    </div>
  );
}
