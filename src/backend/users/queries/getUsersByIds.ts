import { inArray } from 'drizzle-orm';

import { database } from '@/backend/db/database';
import { users } from '@/backend/db/schema/users';
import type { User } from '@/shared/users/types';

export function getUsersByIds(userIds: number[]): Promise<User[]> {
  return database
    .select({ displayName: users.displayName, id: users.id })
    .from(users)
    .where(inArray(users.id, userIds));
}
