'use client';

import { PageTitle } from '@/components/PageTitle';
import { GiftDetails } from '@/gifts/components/GiftDetails';
import { useWishlistGifts } from '@/gifts/GiftsProvider';
import type { Gift } from '@/gifts/types';
import { sortGifts } from '@/gifts/utils/sortGifts';
import { useTranslate } from '@/i18n/useTranslate';
import { useGiftPurchase } from '@/purchases/PurchasesProvider';
import { isPurchaseComplete } from '@/purchases/utils/isPurchaseComplete';
import { useUserDisplayName } from '@/users/UsersProvider';
import { GiftList, GiftListItem } from '@/wishlists/page/components/GiftList';
import { GiftListToolbar } from '@/wishlists/page/components/GiftListToolbar';
import { GiftPurchaseControl } from '@/wishlists/page/components/GiftPurchaseControl';
import { GroupPurchaseProposals } from '@/wishlists/page/components/GroupPurchaseProposals';
import { useGiftListDisplay } from '@/wishlists/page/useGiftListDisplay';
import { useWishlist } from '@/wishlists/WishlistsProvider';

export function VisitorWishlist({ wishlistId }: { wishlistId: number }) {
  const translate = useTranslate();
  const wishlist = useWishlist(wishlistId);
  const { sort, view } = useGiftListDisplay();
  const gifts = sortGifts(useWishlistGifts(wishlistId), sort);
  const ownerName =
    useUserDisplayName(wishlist?.ownerId ?? null) ?? translate('Someone');
  if (!wishlist) {
    return null;
  }

  return (
    <div className="flex flex-col gap-8">
      <header>
        <PageTitle>{wishlist.title}</PageTitle>
        <p className="text-sm text-pine-muted">
          {translate(
            "{ownerName}'s list. {ownerName} can't see which gifts are bought.",
            { ownerName }
          )}
        </p>
      </header>
      {gifts.length === 0 && (
        <p className="text-sm text-pine-muted">
          {translate("{ownerName} hasn't added any gift yet.", { ownerName })}
        </p>
      )}
      <GroupPurchaseProposals wishlistId={wishlistId} />
      <GiftListToolbar />
      <GiftList view={view}>
        {gifts.map((gift) => (
          <VisitorGiftListItem gift={gift} key={gift.id} />
        ))}
      </GiftList>
    </div>
  );
}

function VisitorGiftListItem({ gift }: { gift: Gift }) {
  const giftPurchase = useGiftPurchase(gift.id);

  return (
    <GiftListItem>
      <GiftDetails
        gift={gift}
        isBought={giftPurchase !== null && isPurchaseComplete(giftPurchase)}
      />
      <GiftPurchaseControl gift={gift} />
    </GiftListItem>
  );
}
