import { create } from '@/backend/groups/actions';
import { getByMemberId } from '@/backend/groups/queries';
import { requireCurrent } from '@/backend/users/queries';
import { Overview } from '@/frontend/groups/OverviewLoader/Overview';
import { Provider as GroupsProvider } from '@/frontend/groups/Provider';
import type { Language } from '@/shared/i18n/types';

export async function OverviewLoader({ language }: { language: Language }) {
  const currentUser = await requireCurrent(language, '/');

  return (
    <GroupsProvider
      createGroup={create.bind(null, language)}
      groups={await getByMemberId(currentUser.id)}
    >
      <Overview />
    </GroupsProvider>
  );
}
