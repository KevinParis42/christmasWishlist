import { JoinLoader } from '@/frontend/groups/JoinLoader';
import { getLanguageFromParams } from '@/frontend/i18n/getLanguageFromParams';

export default async function JoinGroupPage({
  params,
}: PageProps<'/[lang]/groups/join/[inviteToken]'>) {
  return (
    <JoinLoader
      inviteToken={(await params).inviteToken}
      language={await getLanguageFromParams(params)}
    />
  );
}
