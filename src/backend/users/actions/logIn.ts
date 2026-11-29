'use server';

import { eq } from 'drizzle-orm';
import { redirect } from 'next/navigation';

import { database } from '@/backend/db/database';
import { users } from '@/backend/db/schema/users';
import { startSession } from '@/backend/users/startSession';
import { isPasswordMatching } from '@/backend/users/utils/isPasswordMatching';
import { normalizeUsername } from '@/backend/users/utils/normalizeUsername';
import type { AuthFormState } from '@/shared/users/types';
import { getSafeReturnPath } from '@/shared/users/utils/getSafeReturnPath';

export async function logIn(
  _previousState: AuthFormState,
  formData: FormData
): Promise<AuthFormState> {
  const [user] = await database
    .select({ id: users.id, passwordHash: users.passwordHash })
    .from(users)
    .where(
      eq(users.username, normalizeUsername(String(formData.get('username'))))
    );
  if (
    !user ||
    !(await isPasswordMatching(
      String(formData.get('password') ?? ''),
      user.passwordHash
    ))
  ) {
    return { errorKey: 'Wrong username or password' };
  }

  await startSession(user.id);
  redirect(getSafeReturnPath(formData.get('next')));
}
