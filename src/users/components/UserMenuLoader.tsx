import type { Language } from '@/i18n/types';
import { logOut } from '@/users/actions/logOut';
import { UserMenu } from '@/users/components/UserMenu';
import { getCurrentUser } from '@/users/queries/getCurrentUser';
import { UsersProvider } from '@/users/UsersProvider';

export async function UserMenuLoader({ language }: { language: Language }) {
  return (
    <UsersProvider currentUser={await getCurrentUser()} users={[]}>
      <UserMenu logOut={logOut.bind(null, language)} />
    </UsersProvider>
  );
}
