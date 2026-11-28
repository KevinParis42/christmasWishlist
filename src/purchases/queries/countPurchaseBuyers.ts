import { sql } from 'drizzle-orm';

import { purchaseBuyers, purchases } from '@/db/schema';

export function countPurchaseBuyers() {
  return sql<number>`(select count(*) from ${purchaseBuyers} where ${purchaseBuyers.giftId} = ${purchases.giftId})`;
}
