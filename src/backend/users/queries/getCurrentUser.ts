import { and, eq, gt, sql } from 'drizzle-orm';
import { cookies } from 'next/headers';
import { cache } from 'react';

import { database } from '@/backend/db/database';
import { sessions } from '@/backend/db/schema/sessions';
import { users } from '@/backend/db/schema/users';
import { SESSION_COOKIE } from '@/backend/users/constants';
import { hashSessionToken } from '@/backend/users/utils/hashSessionToken';
import type { User } from '@/shared/users/types';

export const getCurrentUser = cache(async (): Promise<User | null> => {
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
