import type { Purchase } from '@/shared/purchases/types';

export function isPurchaseComplete(purchase: Purchase) {
  return purchase.buyerIds.length >= purchase.requiredBuyerCount;
}
