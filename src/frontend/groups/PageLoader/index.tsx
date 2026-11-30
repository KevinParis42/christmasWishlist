import { notFound } from 'next/navigation';

import { getByWishlistIds } from '@/backend/gifts/queries/getByWishlistIds';
import { regenerateInviteLink } from '@/backend/groups/actions/regenerateInviteLink';
import { get } from '@/backend/groups/queries/get';
import { isMember } from '@/backend/groups/queries/isMember';
import { getByGiftIds } from '@/backend/purchases/queries/getByGiftIds';
import { getByIds } from '@/backend/users/queries/getByIds';
import { requireCurrent } from '@/backend/users/queries/requireCurrent';
import { create as createWishlist } from '@/backend/wishlists/actions/create';
import { getByGroupId } from '@/backend/wishlists/queries/getByGroupId';
import { Provider as GiftsProvider } from '@/frontend/gifts/Provider';
import { Overview } from '@/frontend/groups/PageLoader/Overview';
import { Provider as GroupsProvider } from '@/frontend/groups/Provider';
import { Provider as PurchasesProvider } from '@/frontend/purchases/Provider';
import { Provider as UsersProvider } from '@/frontend/users/Provider';
import { Provider as WishlistsProvider } from '@/frontend/wishlists/Provider';
import type { Language } from '@/shared/i18n/types';

export async function PageLoader({
  groupId,
  language,
}: {
  groupId: string;
  language: Language;
}) {
  const currentUser = await requireCurrent(language, `/groups/${groupId}`);
  if (!/^\d+$/.test(groupId)) {
    notFound();
  }
  const group = await get(Number(groupId));
  if (!group || !(await isMember(group.id, currentUser.id))) {
    notFound();
  }
  const wishlists = await getByGroupId(group.id);
  const [gifts, users] = await Promise.all([
    getByWishlistIds(wishlists.map((wishlist) => wishlist.id)),
    getByIds([...new Set(wishlists.map((wishlist) => wishlist.ownerId))]),
  ]);
  const otherWishlistIds = wishlists
    .filter((wishlist) => wishlist.ownerId !== currentUser.id)
    .map((wishlist) => wishlist.id);
  const purchases = await getByGiftIds(
    gifts
      .filter((gift) => otherWishlistIds.includes(gift.wishlistId))
      .map((gift) => gift.id)
  );

  return (
    <GroupsProvider
      groups={[group]}
      regenerateInviteLink={regenerateInviteLink}
    >
      <UsersProvider currentUser={currentUser} users={users}>
        <WishlistsProvider
          createWishlist={createWishlist.bind(null, language, group.id)}
          wishlists={wishlists}
        >
          <GiftsProvider gifts={gifts}>
            <PurchasesProvider purchases={purchases}>
              <Overview groupId={group.id} />
            </PurchasesProvider>
          </GiftsProvider>
        </WishlistsProvider>
      </UsersProvider>
    </GroupsProvider>
  );
}
