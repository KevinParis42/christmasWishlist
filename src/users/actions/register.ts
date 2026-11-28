'use server';

import { redirect } from 'next/navigation';

import { database } from '@/db/database';
import { users } from '@/db/schema';
import { MINIMUM_PASSWORD_LENGTH } from '@/users/constants';
import { startSession } from '@/users/startSession';
import type { AuthFormState } from '@/users/types';
import { getSafeReturnPath } from '@/users/utils/getSafeReturnPath';
import { hashPassword } from '@/users/utils/hashPassword';
import { normalizeUsername } from '@/users/utils/normalizeUsername';

export async function register(
  _previousState: AuthFormState,
  formData: FormData
): Promise<AuthFormState> {
  const username = normalizeUsername(String(formData.get('username') ?? ''));
  const displayName = String(formData.get('displayName') ?? '').trim();
  const password = String(formData.get('password') ?? '');

  if (!/^[a-z0-9._-]{3,30}$/.test(username)) {
    return {
      errorKey:
        'The username must be 3 to 30 characters (letters, digits, . _ -)',
    };
  }
  if (displayName.length === 0 || displayName.length > 50) {
    return { errorKey: 'The display name must be 1 to 50 characters' };
  }
  if (password.length < MINIMUM_PASSWORD_LENGTH) {
    return {
      errorKey: 'The password must be at least {minimumLength} characters',
    };
  }

  const [createdUser] = await database
    .insert(users)
    .values({
      displayName,
      passwordHash: await hashPassword(password),
      username,
    })
    .onConflictDoNothing()
    .returning({ id: users.id });
  if (!createdUser) {
    return { errorKey: 'This username is already taken' };
  }

  await startSession(createdUser.id);
  redirect(getSafeReturnPath(formData.get('next')));
}
