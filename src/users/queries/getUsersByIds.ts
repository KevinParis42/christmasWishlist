import { inArray } from 'drizzle-orm';

import { database } from '@/db/database';
import { users } from '@/db/schema';
import type { User } from '@/users/types';

export function getUsersByIds(userIds: number[]): Promise<User[]> {
  return database
    .select({ displayName: users.displayName, id: users.id })
    .from(users)
    .where(inArray(users.id, userIds));
}
