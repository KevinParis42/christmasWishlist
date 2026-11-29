import { sql } from 'drizzle-orm';

import { purchaseBuyers } from '@/backend/db/schema/purchaseBuyers';
import { purchases } from '@/backend/db/schema/purchases';

export function countPurchaseBuyers() {
  return sql<number>`(select count(*) from ${purchaseBuyers} where ${purchaseBuyers.giftId} = ${purchases.giftId})`;
}
