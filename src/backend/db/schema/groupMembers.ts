import { integer, pgTable, primaryKey, timestamp } from 'drizzle-orm/pg-core';

import { groups } from '@/backend/db/schema/groups';
import { users } from '@/backend/db/schema/users';

export const groupMembers = pgTable(
  'group_members',
  {
    groupId: integer('group_id')
      .notNull()
      .references(() => groups.id, { onDelete: 'cascade' }),
    joinedAt: timestamp('joined_at', { withTimezone: true })
      .notNull()
      .defaultNow(),
    userId: integer('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
  },
  (table) => [primaryKey({ columns: [table.groupId, table.userId] })]
);
