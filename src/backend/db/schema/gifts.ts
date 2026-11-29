import {
  integer,
  numeric,
  pgTable,
  serial,
  text,
  timestamp,
} from 'drizzle-orm/pg-core';

import { wishlists } from '@/backend/db/schema/wishlists';
import { CURRENCIES } from '@/shared/gifts/constants';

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
