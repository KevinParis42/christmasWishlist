'use server';

import { and, eq, gt, inArray, lt, or } from 'drizzle-orm';
import { refresh } from 'next/cache';

import { database } from '@/backend/db/database';
import { purchaseBuyers } from '@/backend/db/schema/purchaseBuyers';
import { purchases } from '@/backend/db/schema/purchases';
import { isBuyableBy } from '@/backend/gifts/queries';
import {
  countBuyers,
  deleteIncomplete,
  hasNoBuyer,
  insertBuyerWhere,
} from '@/backend/purchases/queries';
import { getCurrentOrThrow } from '@/backend/users/queries';
import {
  MAXIMUM_GROUP_BUYER_COUNT,
  MINIMUM_GROUP_BUYER_COUNT,
} from '@/shared/purchases/constants';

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

export async function joinGroup(giftId: number) {
  const currentUser = await getCurrentOrThrow();
  if (!(await isBuyableBy(giftId, currentUser.id))) {
    throw new Error('Only the other members of the group can buy this gift');
  }

  await insertBuyerWhere(
    giftId,
    currentUser.id,
    and(
      gt(purchases.requiredBuyerCount, 1),
      lt(countBuyers(), purchases.requiredBuyerCount)
    )
  );
  refresh();
}

export async function leave(giftId: number) {
  const currentUser = await getCurrentOrThrow();
  await database.batch([
    database.delete(purchaseBuyers).where(
      and(
        eq(purchaseBuyers.giftId, giftId),
        eq(purchaseBuyers.userId, currentUser.id),
        inArray(
          purchaseBuyers.giftId,
          database
            .select({ giftId: purchases.giftId })
            .from(purchases)
            .where(
              or(
                eq(purchases.requiredBuyerCount, 1),
                lt(countBuyers(), purchases.requiredBuyerCount)
              )
            )
        )
      )
    ),
    database
      .delete(purchases)
      .where(and(eq(purchases.giftId, giftId), hasNoBuyer(giftId))),
  ]);
  refresh();
}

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
