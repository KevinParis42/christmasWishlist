import { integer, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

import { users } from '@/backend/db/schema/users';

export const groups = pgTable('groups', {
  createdAt: timestamp('created_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
  creatorId: integer('creator_id')
    .notNull()
    .references(() => users.id),
  id: serial('id').primaryKey(),
  inviteToken: text('invite_token').notNull().unique(),
  name: text('name').notNull(),
});
