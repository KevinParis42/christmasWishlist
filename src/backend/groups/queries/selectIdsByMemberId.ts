import { eq } from 'drizzle-orm';

import { database } from '@/backend/db/database';
import { groupMembers } from '@/backend/db/schema/groupMembers';

export function selectIdsByMemberId(userId: number) {
  return database
    .select({ id: groupMembers.groupId })
    .from(groupMembers)
    .where(eq(groupMembers.userId, userId));
}
