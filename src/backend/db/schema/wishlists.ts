import { integer, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

import { users } from '@/backend/db/schema/users';

export const wishlists = pgTable('wishlists', {
  createdAt: timestamp('created_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
  id: serial('id').primaryKey(),
  ownerId: integer('owner_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  title: text('title').notNull(),
});
