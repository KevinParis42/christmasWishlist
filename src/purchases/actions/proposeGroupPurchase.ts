'use server';

import { and, eq } from 'drizzle-orm';
import { refresh } from 'next/cache';

import { database } from '@/db/database';
import { purchases } from '@/db/schema';
import { isGiftBuyableBy } from '@/gifts/queries/isGiftBuyableBy';
import {
  MAXIMUM_GROUP_BUYER_COUNT,
  MINIMUM_GROUP_BUYER_COUNT,
} from '@/purchases/constants';
import { hasNoPurchaseBuyer } from '@/purchases/queries/hasNoPurchaseBuyer';
import { insertPurchaseBuyerWhere } from '@/purchases/queries/insertPurchaseBuyerWhere';
import { getCurrentUserOrThrow } from '@/users/queries/getCurrentUserOrThrow';

export async function proposeGroupPurchase(giftId: number, formData: FormData) {
  const currentUser = await getCurrentUserOrThrow();
  const requiredBuyerCount = Number(formData.get('requiredBuyerCount'));
  if (
    !Number.isInteger(requiredBuyerCount) ||
    requiredBuyerCount < MINIMUM_GROUP_BUYER_COUNT ||
    requiredBuyerCount > MAXIMUM_GROUP_BUYER_COUNT
  ) {
    throw new Error('A group purchase needs between 2 and 20 people');
  }
  if (!(await isGiftBuyableBy(giftId, currentUser.id))) {
    throw new Error('This gift cannot be bought by its owner');
  }

  await database.batch([
    database
      .insert(purchases)
      .values({ giftId, requiredBuyerCount })
      .onConflictDoNothing(),
    insertPurchaseBuyerWhere(
      giftId,
      currentUser.id,
      and(
        eq(purchases.requiredBuyerCount, requiredBuyerCount),
        hasNoPurchaseBuyer(giftId)
      )
    ),
  ]);
  refresh();
}
