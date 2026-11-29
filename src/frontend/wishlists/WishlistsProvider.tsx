'use client';

import { createContext, type ReactNode, useContext } from 'react';

import type { Wishlist } from '@/shared/wishlists/types';

type Wishlists = {
  createWishlist: (formData: FormData) => Promise<void>;
  deleteWishlist: (wishlistId: number) => Promise<void>;
  wishlists: Wishlist[];
};

const DEFAULT_WISHLISTS: Wishlists = {
  createWishlist: async () => {},
  deleteWishlist: async () => {},
  wishlists: [],
};

const WishlistsContext = createContext<Wishlists>(DEFAULT_WISHLISTS);

export function WishlistsProvider({
  children,
  ...wishlists
}: Partial<Wishlists> & { children: ReactNode }) {
  return (
    <WishlistsContext value={{ ...DEFAULT_WISHLISTS, ...wishlists }}>
      {children}
    </WishlistsContext>
  );
}

export function useWishlists() {
  return useContext(WishlistsContext);
}

export function useWishlist(wishlistId: number) {
  return (
    useContext(WishlistsContext).wishlists.find(
      (wishlist) => wishlist.id === wishlistId
    ) ?? null
  );
}
