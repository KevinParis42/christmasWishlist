'use server';

import { and, eq } from 'drizzle-orm';
import { refresh } from 'next/cache';

import { database } from '@/backend/db/database';
import { purchases } from '@/backend/db/schema/purchases';
import { isBuyableBy } from '@/backend/gifts/queries/isBuyableBy';
import { deleteIncomplete } from '@/backend/purchases/queries/deleteIncomplete';
import { hasNoBuyer } from '@/backend/purchases/queries/hasNoBuyer';
import { insertBuyerWhere } from '@/backend/purchases/queries/insertBuyerWhere';
import { getCurrentOrThrow } from '@/backend/users/queries/getCurrentOrThrow';

export async function buyGift(giftId: number) {
  const currentUser = await getCurrentOrThrow();
  if (!(await isBuyableBy(giftId, currentUser.id))) {
    throw new Error('Only the other members of the group can buy this gift');
  }

  await database.batch([
    deleteIncomplete(giftId),
    database
      .insert(purchases)
      .values({ giftId, requiredBuyerCount: 1 })
      .onConflictDoNothing(),
    insertBuyerWhere(
      giftId,
      currentUser.id,
      and(eq(purchases.requiredBuyerCount, 1), hasNoBuyer(giftId))
    ),
  ]);
  refresh();
}
