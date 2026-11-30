import { eq } from 'drizzle-orm';

import { database } from '@/backend/db/database';
import { groupMembers } from '@/backend/db/schema/groupMembers';
import { groups } from '@/backend/db/schema/groups';

export function selectGroupColumns() {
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
