'use server';

import { redirect } from 'next/navigation';

import { database } from '@/backend/db/database';
import { users } from '@/backend/db/schema/users';
import { startSession } from '@/backend/users/startSession';
import { hashPassword } from '@/backend/users/utils/hashPassword';
import { normalizeUsername } from '@/backend/users/utils/normalizeUsername';
import { MINIMUM_PASSWORD_LENGTH } from '@/shared/users/constants';
import type { AuthFormState } from '@/shared/users/types';
import { getSafeReturnPath } from '@/shared/users/utils/getSafeReturnPath';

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
