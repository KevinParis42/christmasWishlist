import { and, inArray, ne } from 'drizzle-orm';

import { database } from '@/backend/db/database';
import { wishlists } from '@/backend/db/schema/wishlists';
import { selectIdsByMemberId } from '@/backend/groups/queries/selectIdsByMemberId';

export function selectIdsBuyableBy(userId: number) {
  return database
    .select({ id: wishlists.id })
    .from(wishlists)
    .where(
      and(
        inArray(wishlists.groupId, selectIdsByMemberId(userId)),
        ne(wishlists.ownerId, userId)
      )
    );
}
