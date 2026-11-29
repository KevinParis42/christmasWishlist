import { logOut } from '@/backend/users/actions/logOut';
import { getCurrentUser } from '@/backend/users/queries/getCurrentUser';
import { UserMenu } from '@/frontend/users/UserMenuLoader/UserMenu';
import { UsersProvider } from '@/frontend/users/UsersProvider';
import type { Language } from '@/shared/i18n/types';

export async function UserMenuLoader({ language }: { language: Language }) {
  return (
    <UsersProvider currentUser={await getCurrentUser()} users={[]}>
      <UserMenu logOut={logOut.bind(null, language)} />
    </UsersProvider>
  );
}
