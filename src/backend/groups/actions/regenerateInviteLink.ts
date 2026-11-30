'use server';

import { and, eq } from 'drizzle-orm';
import { refresh } from 'next/cache';

import { database } from '@/backend/db/database';
import { groups } from '@/backend/db/schema/groups';
import { generateInviteToken } from '@/backend/groups/utils/generateInviteToken';
import { getCurrentOrThrow } from '@/backend/users/queries/getCurrentOrThrow';

export async function regenerateInviteLink(groupId: number) {
  const currentUser = await getCurrentOrThrow();
  await database
    .update(groups)
    .set({ inviteToken: generateInviteToken() })
    .where(and(eq(groups.id, groupId), eq(groups.creatorId, currentUser.id)));
  refresh();
}
