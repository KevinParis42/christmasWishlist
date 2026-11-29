import { integer, pgTable, timestamp } from 'drizzle-orm/pg-core';

import { gifts } from '@/backend/db/schema/gifts';

export const purchases = pgTable('purchases', {
  createdAt: timestamp('created_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
  giftId: integer('gift_id')
    .primaryKey()
    .references(() => gifts.id, { onDelete: 'cascade' }),
  requiredBuyerCount: integer('required_buyer_count').notNull(),
});
