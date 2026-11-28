import { notFound } from 'next/navigation';

import { addGift } from '@/gifts/actions/addGift';
import { cancelGiftPurchase } from '@/gifts/actions/cancelGiftPurchase';
import { deleteGift } from '@/gifts/actions/deleteGift';
import { importAmazonWishlist } from '@/gifts/actions/importAmazonWishlist';
import { markGiftPurchased } from '@/gifts/actions/markGiftPurchased';
import { updateGift } from '@/gifts/actions/updateGift';
import { GiftsProvider } from '@/gifts/GiftsProvider';
import { getGiftPurchases } from '@/gifts/queries/getGiftPurchases';
import { getGiftsByWishlistIds } from '@/gifts/queries/getGiftsByWishlistIds';
import type { Language } from '@/i18n/types';
import { getUsersByIds } from '@/users/queries/getUsersByIds';
import { requireCurrentUser } from '@/users/queries/requireCurrentUser';
import { UsersProvider } from '@/users/UsersProvider';
import { deleteWishlist } from '@/wishlists/actions/deleteWishlist';
import { OwnerWishlist } from '@/wishlists/page/components/OwnerWishlist';
import { VisitorWishlist } from '@/wishlists/page/components/VisitorWishlist';
import { getWishlist } from '@/wishlists/queries/getWishlist';
import { WishlistsProvider } from '@/wishlists/WishlistsProvider';

export async function WishlistPageLoader({
  language,
  wishlistId,
}: {
  language: Language;
  wishlistId: string;
}) {
  const currentUser = await requireCurrentUser(
    language,
    `/wishlists/${wishlistId}`
  );
  if (!/^\d+$/.test(wishlistId)) {
    notFound();
  }
  const wishlist = await getWishlist(Number(wishlistId));
  if (!wishlist) {
    notFound();
  }
  const gifts = await getGiftsByWishlistIds([wishlist.id]);

  if (wishlist.ownerId === currentUser.id) {
    return (
      <UsersProvider currentUser={currentUser} users={[currentUser]}>
        <WishlistsProvider
          deleteWishlist={deleteWishlist.bind(null, language)}
          wishlists={[wishlist]}
        >
          <GiftsProvider
            addGift={addGift.bind(null, wishlist.id)}
            deleteGift={deleteGift}
            gifts={gifts}
            importAmazonWishlist={importAmazonWishlist.bind(null, wishlist.id)}
            updateGift={updateGift}
          >
            <OwnerWishlist wishlistId={wishlist.id} />
          </GiftsProvider>
        </WishlistsProvider>
      </UsersProvider>
    );
  }

  const giftPurchases = await getGiftPurchases(wishlist.id);
  const users = await getUsersByIds([
    wishlist.ownerId,
    ...giftPurchases.map((giftPurchase) => giftPurchase.purchasedById),
  ]);
  return (
    <UsersProvider currentUser={currentUser} users={users}>
      <WishlistsProvider wishlists={[wishlist]}>
        <GiftsProvider
          cancelGiftPurchase={cancelGiftPurchase}
          giftPurchases={giftPurchases}
          gifts={gifts}
          markGiftPurchased={markGiftPurchased}
        >
          <VisitorWishlist wishlistId={wishlist.id} />
        </GiftsProvider>
      </WishlistsProvider>
    </UsersProvider>
  );
}
