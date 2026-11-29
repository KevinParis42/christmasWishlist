import {
  integer,
  numeric,
  pgTable,
  primaryKey,
  serial,
  text,
  timestamp,
} from 'drizzle-orm/pg-core';

import { CURRENCIES } from '@/gifts/constants';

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
  currency: text('currency', { enum: CURRENCIES }).notNull().default('EUR'),
  id: serial('id').primaryKey(),
  imageUrl: text('image_url'),
  note: text('note'),
  price: numeric('price', { mode: 'number', precision: 10, scale: 2 }),
  title: text('title').notNull(),
  url: text('url'),
  wishlistId: integer('wishlist_id')
    .notNull()
    .references(() => wishlists.id, { onDelete: 'cascade' }),
});

export const purchases = pgTable('purchases', {
  createdAt: timestamp('created_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
  giftId: integer('gift_id')
    .primaryKey()
    .references(() => gifts.id, { onDelete: 'cascade' }),
  requiredBuyerCount: integer('required_buyer_count').notNull(),
});

export const purchaseBuyers = pgTable(
  'purchase_buyers',
  {
    giftId: integer('gift_id')
      .notNull()
      .references(() => purchases.giftId, { onDelete: 'cascade' }),
    joinedAt: timestamp('joined_at', { withTimezone: true })
      .notNull()
      .defaultNow(),
    userId: integer('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
  },
  (table) => [primaryKey({ columns: [table.giftId, table.userId] })]
);
