import { getCurrentUser } from '@/backend/users/queries/getCurrentUser';

export async function getCurrentUserOrThrow() {
  const currentUser = await getCurrentUser();
  if (!currentUser) {
    throw new Error('You must be logged in');
  }
  return currentUser;
}
