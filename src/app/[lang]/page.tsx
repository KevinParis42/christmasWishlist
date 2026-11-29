import { getLanguageFromParams } from '@/frontend/i18n/getLanguageFromParams';
import { OverviewLoader } from '@/frontend/wishlists/OverviewLoader';

export default async function Home({ params }: PageProps<'/[lang]'>) {
  return <OverviewLoader language={await getLanguageFromParams(params)} />;
}
