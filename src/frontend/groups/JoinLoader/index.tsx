import { notFound, redirect } from 'next/navigation';

import { join } from '@/backend/groups/actions/join';
import { getByInviteToken } from '@/backend/groups/queries/getByInviteToken';
import { isMember } from '@/backend/groups/queries/isMember';
import { requireCurrent } from '@/backend/users/queries/requireCurrent';
import { Invitation } from '@/frontend/groups/JoinLoader/Invitation';
import { Provider as GroupsProvider } from '@/frontend/groups/Provider';
import type { Language } from '@/shared/i18n/types';
import { getLocalizedPath } from '@/shared/i18n/utils/getLocalizedPath';

export async function JoinLoader({
  inviteToken,
  language,
}: {
  inviteToken: string;
  language: Language;
}) {
  const currentUser = await requireCurrent(
    language,
    `/groups/join/${inviteToken}`
  );
  const group = await getByInviteToken(inviteToken);
  if (!group) {
    notFound();
  }
  if (await isMember(group.id, currentUser.id)) {
    redirect(getLocalizedPath(language, `/groups/${group.id}`));
  }

  return (
    <GroupsProvider
      groups={[group]}
      joinGroup={join.bind(null, language, inviteToken)}
    >
      <Invitation groupId={group.id} />
    </GroupsProvider>
  );
}
