import { and, asc, eq } from 'drizzle-orm';

import { database } from '@/backend/db/database';
import { groupMembers } from '@/backend/db/schema/groupMembers';
import { groups } from '@/backend/db/schema/groups';
import { selectGroupColumns } from '@/backend/groups/queries/selectGroupColumns';
import type { Group } from '@/shared/groups/types';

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
