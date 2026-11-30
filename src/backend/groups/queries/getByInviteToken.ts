import { eq } from 'drizzle-orm';

import { database } from '@/backend/db/database';
import { groups } from '@/backend/db/schema/groups';
import { selectGroupColumns } from '@/backend/groups/queries/selectGroupColumns';
import type { Group } from '@/shared/groups/types';

export async function getByInviteToken(
  inviteToken: string
): Promise<Group | null> {
  const [group] = await database
    .select(selectGroupColumns())
    .from(groups)
    .where(eq(groups.inviteToken, inviteToken));
  return group ?? null;
}
