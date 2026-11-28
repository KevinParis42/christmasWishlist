import type { Purchase } from '@/purchases/types';

export function isPurchaseComplete(purchase: Purchase) {
  return purchase.buyerIds.length >= purchase.requiredBuyerCount;
}
