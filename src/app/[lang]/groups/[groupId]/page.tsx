import { PageLoader } from '@/frontend/groups/PageLoader';
import { getLanguageFromParams } from '@/frontend/i18n/getLanguageFromParams';

export default async function GroupPage({
  params,
}: PageProps<'/[lang]/groups/[groupId]'>) {
  return (
    <PageLoader
      groupId={(await params).groupId}
      language={await getLanguageFromParams(params)}
    />
  );
}
