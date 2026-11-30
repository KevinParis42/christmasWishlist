'use server';

import { and, eq } from 'drizzle-orm';
import { refresh } from 'next/cache';

import { database } from '@/backend/db/database';
import { purchases } from '@/backend/db/schema/purchases';
import { isBuyableBy } from '@/backend/gifts/queries/isBuyableBy';
import { hasNoBuyer } from '@/backend/purchases/queries/hasNoBuyer';
import { insertBuyerWhere } from '@/backend/purchases/queries/insertBuyerWhere';
import { getCurrentOrThrow } from '@/backend/users/queries/getCurrentOrThrow';
import {
  MAXIMUM_GROUP_BUYER_COUNT,
  MINIMUM_GROUP_BUYER_COUNT,
} from '@/shared/purchases/constants';

export async function proposeGroup(giftId: number, formData: FormData) {
  const currentUser = await getCurrentOrThrow();
  const requiredBuyerCount = Number(formData.get('requiredBuyerCount'));
  if (
    !Number.isInteger(requiredBuyerCount) ||
    requiredBuyerCount < MINIMUM_GROUP_BUYER_COUNT ||
    requiredBuyerCount > MAXIMUM_GROUP_BUYER_COUNT
  ) {
    throw new Error('A group purchase needs between 2 and 20 people');
  }
  if (!(await isBuyableBy(giftId, currentUser.id))) {
    throw new Error('Only the other members of the group can buy this gift');
  }

  await database.batch([
    database
      .insert(purchases)
      .values({ giftId, requiredBuyerCount })
      .onConflictDoNothing(),
    insertBuyerWhere(
      giftId,
      currentUser.id,
      and(
        eq(purchases.requiredBuyerCount, requiredBuyerCount),
        hasNoBuyer(giftId)
      )
    ),
  ]);
  refresh();
}
