import { getLanguageFromParams } from '@/frontend/i18n/getLanguageFromParams';
import { WishlistPageLoader } from '@/frontend/wishlists/page/WishlistPageLoader';

export default async function WishlistPage({
  params,
}: PageProps<'/[lang]/wishlists/[wishlistId]'>) {
  return (
    <WishlistPageLoader
      language={await getLanguageFromParams(params)}
      wishlistId={(await params).wishlistId}
    />
  );
}
