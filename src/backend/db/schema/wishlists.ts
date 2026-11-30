import { integer, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

import { groups } from '@/backend/db/schema/groups';
import { users } from '@/backend/db/schema/users';

export const wishlists = pgTable('wishlists', {
  createdAt: timestamp('created_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
  groupId: integer('group_id')
    .notNull()
    .references(() => groups.id, { onDelete: 'cascade' }),
  id: serial('id').primaryKey(),
  ownerId: integer('owner_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  title: text('title').notNull(),
});
