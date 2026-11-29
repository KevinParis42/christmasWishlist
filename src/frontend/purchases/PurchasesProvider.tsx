'use client';

import { createContext, type ReactNode, useContext } from 'react';

import type { Purchase } from '@/shared/purchases/types';

type Purchases = {
  buyGift: (giftId: number) => Promise<void>;
  joinGroupPurchase: (giftId: number) => Promise<void>;
  leavePurchase: (giftId: number) => Promise<void>;
  proposeGroupPurchase: (giftId: number, formData: FormData) => Promise<void>;
  purchases: Purchase[];
};

const DEFAULT_PURCHASES: Purchases = {
  buyGift: async () => {},
  joinGroupPurchase: async () => {},
  leavePurchase: async () => {},
  proposeGroupPurchase: async () => {},
  purchases: [],
};

const PurchasesContext = createContext<Purchases>(DEFAULT_PURCHASES);

export function PurchasesProvider({
  children,
  ...purchases
}: Partial<Purchases> & { children: ReactNode }) {
  return (
    <PurchasesContext value={{ ...DEFAULT_PURCHASES, ...purchases }}>
      {children}
    </PurchasesContext>
  );
}

export function usePurchases() {
  return useContext(PurchasesContext);
}

export function useGiftPurchase(giftId: number) {
  return (
    useContext(PurchasesContext).purchases.find(
      (purchase) => purchase.giftId === giftId
    ) ?? null
  );
}
