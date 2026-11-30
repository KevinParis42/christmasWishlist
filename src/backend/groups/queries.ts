import { and, asc, eq } from 'drizzle-orm';

import { database } from '@/backend/db/database';
import { groupMembers } from '@/backend/db/schema/groupMembers';
import { groups } from '@/backend/db/schema/groups';
import type { Group } from '@/shared/groups/types';

export async function get(groupId: number): Promise<Group | null> {
  const [group] = await database
    .select(selectGroupColumns())
    .from(groups)
    .where(eq(groups.id, groupId));
  return group ?? null;
}

export async function getByInviteToken(
  inviteToken: string
): Promise<Group | null> {
  const [group] = await database
    .select(selectGroupColumns())
    .from(groups)
    .where(eq(groups.inviteToken, inviteToken));
  return group ?? null;
}

export function getByMemberId(userId: number): Promise<Group[]> {
  return database
    .select(selectGroupColumns())
    .from(groups)
    .innerJoin(
      groupMembers,
      and(eq(groupMembers.groupId, groups.id), eq(groupMembers.userId, userId))
    )
    .orderBy(asc(groups.createdAt));
}

export async function isMember(groupId: number, userId: number) {
  const [membership] = await database
    .select({ groupId: groupMembers.groupId })
    .from(groupMembers)
    .where(
      and(eq(groupMembers.groupId, groupId), eq(groupMembers.userId, userId))
    );
  return Boolean(membership);
}

function selectGroupColumns() {
  return {
    creatorId: groups.creatorId,
    id: groups.id,
    inviteToken: groups.inviteToken,
    memberCount: database.$count(
      groupMembers,
      eq(groupMembers.groupId, groups.id)
    ),
    name: groups.name,
  };
}

export function selectIdsByMemberId(userId: number) {
  return database
    .select({ id: groupMembers.groupId })
    .from(groupMembers)
    .where(eq(groupMembers.userId, userId));
}
