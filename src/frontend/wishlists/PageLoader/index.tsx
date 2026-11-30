import { notFound } from 'next/navigation';

import { add } from '@/backend/gifts/actions/add';
import { importAmazonWishlist } from '@/backend/gifts/actions/importAmazonWishlist';
import { remove as deleteGift } from '@/backend/gifts/actions/remove';
import { update } from '@/backend/gifts/actions/update';
import { getByWishlistIds } from '@/backend/gifts/queries/getByWishlistIds';
import { isMember } from '@/backend/groups/queries/isMember';
import { buyGift } from '@/backend/purchases/actions/buyGift';
import { joinGroup } from '@/backend/purchases/actions/joinGroup';
import { leave } from '@/backend/purchases/actions/leave';
import { proposeGroup } from '@/backend/purchases/actions/proposeGroup';
import { getByGiftIds } from '@/backend/purchases/queries/getByGiftIds';
import { getByIds } from '@/backend/users/queries/getByIds';
import { requireCurrent } from '@/backend/users/queries/requireCurrent';
import { remove as deleteWishlist } from '@/backend/wishlists/actions/remove';
import { rename } from '@/backend/wishlists/actions/rename';
import { get } from '@/backend/wishlists/queries/get';
import { Provider as GiftsProvider } from '@/frontend/gifts/Provider';
import { Provider as PurchasesProvider } from '@/frontend/purchases/Provider';
import { Provider as UsersProvider } from '@/frontend/users/Provider';
import { Owner } from '@/frontend/wishlists/PageLoader/Owner';
import { Visitor } from '@/frontend/wishlists/PageLoader/Visitor';
import { Provider as WishlistsProvider } from '@/frontend/wishlists/Provider';
import type { Language } from '@/shared/i18n/types';

export async function PageLoader({
  language,
  wishlistId,
}: {
  language: Language;
  wishlistId: string;
}) {
  const currentUser = await requireCurrent(
    language,
    `/wishlists/${wishlistId}`
  );
  if (!/^\d+$/.test(wishlistId)) {
    notFound();
  }
  const wishlist = await get(Number(wishlistId));
  if (!wishlist || !(await isMember(wishlist.groupId, currentUser.id))) {
    notFound();
  }
  const gifts = await getByWishlistIds([wishlist.id]);

  if (wishlist.ownerId === currentUser.id) {
    return (
      <UsersProvider currentUser={currentUser} users={[currentUser]}>
        <WishlistsProvider
          deleteWishlist={deleteWishlist.bind(null, language)}
          renameWishlist={rename}
          wishlists={[wishlist]}
        >
          <GiftsProvider
            addGift={add.bind(null, wishlist.id)}
            deleteGift={deleteGift}
            gifts={gifts}
            importAmazonWishlist={importAmazonWishlist.bind(null, wishlist.id)}
            updateGift={update}
          >
            <Owner wishlistId={wishlist.id} />
          </GiftsProvider>
        </WishlistsProvider>
      </UsersProvider>
    );
  }

  const purchases = await getByGiftIds(gifts.map((gift) => gift.id));
  const users = await getByIds([
    wishlist.ownerId,
    ...purchases.flatMap((purchase) => purchase.buyerIds),
  ]);
  return (
    <UsersProvider currentUser={currentUser} users={users}>
      <WishlistsProvider wishlists={[wishlist]}>
        <GiftsProvider gifts={gifts}>
          <PurchasesProvider
            buyGift={buyGift}
            joinGroupPurchase={joinGroup}
            leavePurchase={leave}
            proposeGroupPurchase={proposeGroup}
            purchases={purchases}
          >
            <Visitor wishlistId={wishlist.id} />
          </PurchasesProvider>
        </GiftsProvider>
      </WishlistsProvider>
    </UsersProvider>
  );
}
