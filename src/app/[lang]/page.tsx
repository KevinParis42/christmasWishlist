import { OverviewLoader } from '@/frontend/groups/OverviewLoader';
import { getLanguageFromParams } from '@/frontend/i18n/getLanguageFromParams';

export default async function Home({ params }: PageProps<'/[lang]'>) {
  return <OverviewLoader language={await getLanguageFromParams(params)} />;
}
