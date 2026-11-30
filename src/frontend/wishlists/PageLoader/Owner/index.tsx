'use client';

import { useWishlistGifts } from '@/frontend/gifts/Provider';
import { useTranslate } from '@/frontend/i18n/hooks/useTranslate';
import { SidebarLayout } from '@/frontend/SidebarLayout';
import { BackToGroupLink } from '@/frontend/wishlists/PageLoader/BackToGroupLink';
import { GiftList } from '@/frontend/wishlists/PageLoader/GiftList';
import { GiftListToolbar } from '@/frontend/wishlists/PageLoader/GiftListToolbar';
import { useGiftListDisplay } from '@/frontend/wishlists/PageLoader/hooks/useGiftListDisplay';
import { AddGiftForm } from '@/frontend/wishlists/PageLoader/Owner/AddGiftForm';
import { DeleteButton } from '@/frontend/wishlists/PageLoader/Owner/DeleteButton';
import { GiftListItem } from '@/frontend/wishlists/PageLoader/Owner/GiftListItem';
import { Header } from '@/frontend/wishlists/PageLoader/Owner/Header';
import { ImportAmazonForm } from '@/frontend/wishlists/PageLoader/Owner/ImportAmazonForm';
import { sortGifts } from '@/frontend/wishlists/PageLoader/utils/sortGifts';
import { useWishlist } from '@/frontend/wishlists/Provider';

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
      <BackToGroupLink groupId={wishlist.groupId} />
      <Header wishlist={wishlist} />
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
