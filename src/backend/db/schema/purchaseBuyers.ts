import { integer, pgTable, primaryKey, timestamp } from 'drizzle-orm/pg-core';

import { purchases } from '@/backend/db/schema/purchases';
import { users } from '@/backend/db/schema/users';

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
