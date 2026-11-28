import { integer, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  createdAt: timestamp('created_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
  displayName: text('display_name').notNull(),
  id: serial('id').primaryKey(),
  passwordHash: text('password_hash').notNull(),
  username: text('username').notNull().unique(),
});

export const sessions = pgTable('sessions', {
  expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
  tokenHash: text('token_hash').primaryKey(),
  userId: integer('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
});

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

export const gifts = pgTable('gifts', {
  createdAt: timestamp('created_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
  id: serial('id').primaryKey(),
  imageUrl: text('image_url'),
  note: text('note'),
  price: text('price'),
  purchasedById: integer('purchased_by_id').references(() => users.id, {
    onDelete: 'set null',
  }),
  title: text('title').notNull(),
  url: text('url'),
  wishlistId: integer('wishlist_id')
    .notNull()
    .references(() => wishlists.id, { onDelete: 'cascade' }),
});
