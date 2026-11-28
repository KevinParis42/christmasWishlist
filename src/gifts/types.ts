export type Gift = {
  id: number;
  note: string | null;
  price: string | null;
  title: string;
  url: string | null;
  wishlistId: number;
};

export type GiftPurchase = { giftId: number; purchasedById: number };
