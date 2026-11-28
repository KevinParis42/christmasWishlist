'use server';

import { and, eq } from 'drizzle-orm';
import { refresh } from 'next/cache';

import { database } from '@/db/database';
import { gifts } from '@/db/schema';
import { getCurrentUserOrThrow } from '@/users/queries/getCurrentUserOrThrow';

export async function cancelGiftPurchase(giftId: number) {
  const currentUser = await getCurrentUserOrThrow();
  await database
    .update(gifts)
    .set({ purchasedById: null })
    .where(and(eq(gifts.id, giftId), eq(gifts.purchasedById, currentUser.id)));
  refresh();
}
