'use client';

import { createContext, type ReactNode, useContext } from 'react';

import type { AmazonImportAction, Gift, GiftPurchase } from '@/gifts/types';

type Gifts = {
  addGift: (formData: FormData) => Promise<void>;
  cancelGiftPurchase: (giftId: number) => Promise<void>;
  deleteGift: (giftId: number) => Promise<void>;
  giftPurchases: GiftPurchase[];
  gifts: Gift[];
  importAmazonWishlist: AmazonImportAction;
  markGiftPurchased: (giftId: number) => Promise<void>;
  updateGift: (giftId: number, formData: FormData) => Promise<void>;
};

const DEFAULT_GIFTS: Gifts = {
  addGift: async () => {},
  cancelGiftPurchase: async () => {},
  deleteGift: async () => {},
  giftPurchases: [],
  gifts: [],
  importAmazonWishlist: async (previousState) => previousState,
  markGiftPurchased: async () => {},
  updateGift: async () => {},
};

const GiftsContext = createContext<Gifts>(DEFAULT_GIFTS);

export function GiftsProvider({
  children,
  ...gifts
}: Partial<Gifts> & { children: ReactNode }) {
  return (
    <GiftsContext value={{ ...DEFAULT_GIFTS, ...gifts }}>
      {children}
    </GiftsContext>
  );
}

export function useGifts() {
  return useContext(GiftsContext);
}

export function useWishlistGifts(wishlistId: number) {
  return useContext(GiftsContext).gifts.filter(
    (gift) => gift.wishlistId === wishlistId
  );
}

export function useGiftPurchase(giftId: number) {
  return (
    useContext(GiftsContext).giftPurchases.find(
      (giftPurchase) => giftPurchase.giftId === giftId
    ) ?? null
  );
}
