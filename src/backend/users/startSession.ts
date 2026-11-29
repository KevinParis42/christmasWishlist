import { randomBytes } from 'node:crypto';

import { cookies } from 'next/headers';

import { database } from '@/backend/db/database';
import { sessions } from '@/backend/db/schema/sessions';
import {
  SESSION_COOKIE,
  SESSION_DURATION_IN_SECONDS,
} from '@/backend/users/constants';
import { hashSessionToken } from '@/backend/users/utils/hashSessionToken';

export async function startSession(userId: number) {
  const token = randomBytes(32).toString('base64url');
  await database.insert(sessions).values({
    expiresAt: new Date(Date.now() + SESSION_DURATION_IN_SECONDS * 1000),
    tokenHash: hashSessionToken(token),
    userId,
  });

  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    maxAge: SESSION_DURATION_IN_SECONDS,
    path: '/',
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
  });
}
