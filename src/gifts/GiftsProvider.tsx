'use client';

import { createContext, type ReactNode, useContext } from 'react';

import type { AmazonImportAction, Gift } from '@/gifts/types';

type Gifts = {
  addGift: (formData: FormData) => Promise<void>;
  deleteGift: (giftId: number) => Promise<void>;
  gifts: Gift[];
  importAmazonWishlist: AmazonImportAction;
  updateGift: (giftId: number, formData: FormData) => Promise<void>;
};

const DEFAULT_GIFTS: Gifts = {
  addGift: async () => {},
  deleteGift: async () => {},
  gifts: [],
  importAmazonWishlist: async (previousState) => previousState,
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
