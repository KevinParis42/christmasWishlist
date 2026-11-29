'use client';

import { useWishlistGifts } from '@/frontend/gifts/GiftsProvider';
import { useTranslate } from '@/frontend/i18n/useTranslate';
import { useGiftPurchase } from '@/frontend/purchases/PurchasesProvider';
import { useUserDisplayName } from '@/frontend/users/UsersProvider';
import { GiftDetails } from '@/frontend/wishlists/WishlistPageLoader/GiftDetails';
import {
  GiftList,
  GiftListItem,
} from '@/frontend/wishlists/WishlistPageLoader/GiftList';
import { GiftListToolbar } from '@/frontend/wishlists/WishlistPageLoader/GiftListToolbar';
import { PageTitle } from '@/frontend/wishlists/WishlistPageLoader/PageTitle';
import { useGiftListDisplay } from '@/frontend/wishlists/WishlistPageLoader/useGiftListDisplay';
import { sortGifts } from '@/frontend/wishlists/WishlistPageLoader/utils/sortGifts';
import { GiftPurchaseControl } from '@/frontend/wishlists/WishlistPageLoader/VisitorWishlist/GiftPurchaseControl';
import { GroupPurchaseProposals } from '@/frontend/wishlists/WishlistPageLoader/VisitorWishlist/GroupPurchaseProposals';
import { isPurchaseComplete } from '@/frontend/wishlists/WishlistPageLoader/VisitorWishlist/utils/isPurchaseComplete';
import { useWishlist } from '@/frontend/wishlists/WishlistsProvider';
import type { Gift } from '@/shared/gifts/types';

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
