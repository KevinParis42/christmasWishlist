import { getCurrent } from '@/backend/users/queries/getCurrent';

export async function getCurrentOrThrow() {
  const currentUser = await getCurrent();
  if (!currentUser) {
    throw new Error('You must be logged in');
  }
  return currentUser;
}
