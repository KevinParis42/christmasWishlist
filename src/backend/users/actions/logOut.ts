'use server';

import { eq } from 'drizzle-orm';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

import { database } from '@/backend/db/database';
import { sessions } from '@/backend/db/schema/sessions';
import { SESSION_COOKIE } from '@/backend/users/constants';
import { hashSessionToken } from '@/backend/users/utils/hashSessionToken';
import type { Language } from '@/shared/i18n/types';
import { getLocalizedPath } from '@/shared/i18n/utils/getLocalizedPath';

export async function logOut(language: Language) {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (token) {
    await database
      .delete(sessions)
      .where(eq(sessions.tokenHash, hashSessionToken(token)));
  }
  cookieStore.delete(SESSION_COOKIE);
  redirect(getLocalizedPath(language, '/login'));
}
