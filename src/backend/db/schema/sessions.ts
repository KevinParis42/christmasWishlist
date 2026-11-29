import { integer, pgTable, text, timestamp } from 'drizzle-orm/pg-core';

import { users } from '@/backend/db/schema/users';

export const sessions = pgTable('sessions', {
  expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
  tokenHash: text('token_hash').primaryKey(),
  userId: integer('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
});
