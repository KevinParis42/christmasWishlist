'use server';

import { eq } from 'drizzle-orm';
import { redirect } from 'next/navigation';

import { database } from '@/db/database';
import { users } from '@/db/schema';
import { startSession } from '@/users/startSession';
import type { AuthFormState } from '@/users/types';
import { getSafeReturnPath } from '@/users/utils/getSafeReturnPath';
import { isPasswordMatching } from '@/users/utils/isPasswordMatching';
import { normalizeUsername } from '@/users/utils/normalizeUsername';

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
