import { logOut } from '@/backend/users/actions';
import { getCurrent } from '@/backend/users/queries';
import { Menu } from '@/frontend/users/MenuLoader/Menu';
import { Provider } from '@/frontend/users/Provider';
import type { Language } from '@/shared/i18n/types';

export async function MenuLoader({ language }: { language: Language }) {
  return (
    <Provider currentUser={await getCurrent()} users={[]}>
      <Menu logOut={logOut.bind(null, language)} />
    </Provider>
  );
}
