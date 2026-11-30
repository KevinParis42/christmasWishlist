import { and, eq, gt, inArray, sql } from 'drizzle-orm';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { cache } from 'react';

import { database } from '@/backend/db/database';
import { sessions } from '@/backend/db/schema/sessions';
import { users } from '@/backend/db/schema/users';
import { SESSION_COOKIE } from '@/backend/users/constants';
import { hashSessionToken } from '@/backend/users/utils/hashSessionToken';
import type { Language } from '@/shared/i18n/types';
import { getLocalizedPath } from '@/shared/i18n/utils/getLocalizedPath';
import type { User } from '@/shared/users/types';

export function getByIds(userIds: number[]): Promise<User[]> {
  return database
    .select({ displayName: users.displayName, id: users.id })
    .from(users)
    .where(inArray(users.id, userIds));
}

export const getCurrent = cache(async (): Promise<User | null> => {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) {
    return null;
  }

  const [currentUser] = await database
    .select({ displayName: users.displayName, id: users.id })
    .from(sessions)
    .innerJoin(users, eq(sessions.userId, users.id))
    .where(
      and(
        eq(sessions.tokenHash, hashSessionToken(token)),
        gt(sessions.expiresAt, sql`now()`)
      )
    );
  return currentUser ?? null;
});

export async function getCurrentOrThrow() {
  const currentUser = await getCurrent();
  if (!currentUser) {
    throw new Error('You must be logged in');
  }
  return currentUser;
}

export async function requireCurrent(language: Language, path: string) {
  const currentUser = await getCurrent();
  if (!currentUser) {
    redirect(
      getLocalizedPath(
        language,
        `/login?next=${encodeURIComponent(getLocalizedPath(language, path))}`
      )
    );
  }
  return currentUser;
}
