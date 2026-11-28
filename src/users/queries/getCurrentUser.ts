import { and, eq, gt, sql } from 'drizzle-orm';
import { cookies } from 'next/headers';
import { cache } from 'react';

import { database } from '@/db/database';
import { sessions, users } from '@/db/schema';
import { SESSION_COOKIE } from '@/users/constants';
import type { User } from '@/users/types';
import { hashSessionToken } from '@/users/utils/hashSessionToken';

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
