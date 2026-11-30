'use server';

import { redirect } from 'next/navigation';

import { database } from '@/backend/db/database';
import { groupMembers } from '@/backend/db/schema/groupMembers';
import { getByInviteToken } from '@/backend/groups/queries/getByInviteToken';
import { getCurrentOrThrow } from '@/backend/users/queries/getCurrentOrThrow';
import type { Language } from '@/shared/i18n/types';
import { getLocalizedPath } from '@/shared/i18n/utils/getLocalizedPath';

export async function join(language: Language, inviteToken: string) {
  const currentUser = await getCurrentOrThrow();
  const group = await getByInviteToken(inviteToken);
  if (!group) {
    throw new Error('This invitation link is no longer valid');
  }

  await database
    .insert(groupMembers)
    .values({ groupId: group.id, userId: currentUser.id })
    .onConflictDoNothing();
  redirect(getLocalizedPath(language, `/groups/${group.id}`));
}
