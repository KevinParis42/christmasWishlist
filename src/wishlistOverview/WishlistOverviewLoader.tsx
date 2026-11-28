import { GiftsProvider } from '@/gifts/GiftsProvider';
import { getGiftsByWishlistIds } from '@/gifts/queries/getGiftsByWishlistIds';
import type { Language } from '@/i18n/types';
import { getUsersByIds } from '@/users/queries/getUsersByIds';
import { requireCurrentUser } from '@/users/queries/requireCurrentUser';
import { UsersProvider } from '@/users/UsersProvider';
import { WishlistOverview } from '@/wishlistOverview/components/WishlistOverview';
import { createWishlist } from '@/wishlists/actions/createWishlist';
import { getWishlists } from '@/wishlists/queries/getWishlists';
import { WishlistsProvider } from '@/wishlists/WishlistsProvider';

export async function WishlistOverviewLoader({
  language,
}: {
  language: Language;
}) {
  const currentUser = await requireCurrentUser(language, '/');
  const wishlists = await getWishlists();
  const [gifts, users] = await Promise.all([
    getGiftsByWishlistIds(wishlists.map((wishlist) => wishlist.id)),
    getUsersByIds([...new Set(wishlists.map((wishlist) => wishlist.ownerId))]),
  ]);

  return (
    <UsersProvider currentUser={currentUser} users={users}>
      <WishlistsProvider
        createWishlist={createWishlist.bind(null, language)}
        wishlists={wishlists}
      >
        <GiftsProvider gifts={gifts}>
          <WishlistOverview />
        </GiftsProvider>
      </WishlistsProvider>
    </UsersProvider>
  );
}
