'use server';

import { eq } from 'drizzle-orm';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

import { database } from '@/db/database';
import { sessions } from '@/db/schema';
import type { Language } from '@/i18n/types';
import { getLocalizedPath } from '@/i18n/utils/getLocalizedPath';
import { SESSION_COOKIE } from '@/users/constants';
import { hashSessionToken } from '@/users/utils/hashSessionToken';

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
