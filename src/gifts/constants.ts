export const MAXIMUM_GIFT_TITLE_LENGTH = 200;

export const MAXIMUM_GIFT_NOTE_LENGTH = 500;

export const MAXIMUM_GIFT_PRICE = 99_999_999.99;

export const CURRENCIES = ['EUR', 'USD', 'GBP', 'CHF'] as const;

export const DEFAULT_CURRENCY = 'EUR';

export const GIFT_SORTS = [
  'price-ascending',
  'price-descending',
  'oldest',
  'newest',
] as const;
