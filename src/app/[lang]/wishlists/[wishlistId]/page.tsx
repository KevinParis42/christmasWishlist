import { getLanguageFromParams } from '@/frontend/i18n/getLanguageFromParams';
import { PageLoader } from '@/frontend/wishlists/PageLoader';

export default async function WishlistPage({
  params,
}: PageProps<'/[lang]/wishlists/[wishlistId]'>) {
  return (
    <PageLoader
      language={await getLanguageFromParams(params)}
      wishlistId={(await params).wishlistId}
    />
  );
}
