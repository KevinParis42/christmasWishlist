'use server';

import { and, eq } from 'drizzle-orm';
import { refresh } from 'next/cache';
import { redirect } from 'next/navigation';

import { database } from '@/backend/db/database';
import { groupMembers } from '@/backend/db/schema/groupMembers';
import { groups } from '@/backend/db/schema/groups';
import { getByInviteToken } from '@/backend/groups/queries';
import { generateInviteToken } from '@/backend/groups/utils/generateInviteToken';
import { getCurrentOrThrow } from '@/backend/users/queries';
import { getTrimmedTextOrNull } from '@/backend/utils/getTrimmedTextOrNull';
import { MAXIMUM_GROUP_NAME_LENGTH } from '@/shared/groups/constants';
import { translate } from '@/shared/i18n/translate';
import type { Language } from '@/shared/i18n/types';
import { getLocalizedPath } from '@/shared/i18n/utils/getLocalizedPath';

export async function create(language: Language, formData: FormData) {
  const currentUser = await getCurrentOrThrow();
  const [createdGroup] = await database
    .insert(groups)
    .values({
      creatorId: currentUser.id,
      inviteToken: generateInviteToken(),
      name:
        getTrimmedTextOrNull(formData.get('name'))
          ?.slice(0, MAXIMUM_GROUP_NAME_LENGTH)
          .trimEnd() ??
        translate(language, "{name}'s group", {
          name: currentUser.displayName,
        }),
    })
    .returning({ id: groups.id });
  await database
    .insert(groupMembers)
    .values({ groupId: createdGroup.id, userId: currentUser.id });
  redirect(getLocalizedPath(language, `/groups/${createdGroup.id}`));
}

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

export async function regenerateInviteLink(groupId: number) {
  const currentUser = await getCurrentOrThrow();
  await database
    .update(groups)
    .set({ inviteToken: generateInviteToken() })
    .where(and(eq(groups.id, groupId), eq(groups.creatorId, currentUser.id)));
  refresh();
}
