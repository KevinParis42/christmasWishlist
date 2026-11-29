import { eq } from 'drizzle-orm';

import { database } from '@/backend/db/database';
import { wishlists } from '@/backend/db/schema/wishlists';

export function selectIdsOwnedBy(userId: number) {
  return database
    .select({ id: wishlists.id })
    .from(wishlists)
    .where(eq(wishlists.ownerId, userId));
}
