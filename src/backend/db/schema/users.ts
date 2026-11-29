import { pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  createdAt: timestamp('created_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
  displayName: text('display_name').notNull(),
  id: serial('id').primaryKey(),
  passwordHash: text('password_hash').notNull(),
  username: text('username').notNull().unique(),
});
