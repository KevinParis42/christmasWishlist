import type { Currency } from '@/shared/gifts/types';

export function getAmazonCurrency(hostname: string): Currency {
  if (hostname.endsWith('.co.uk')) {
    return 'GBP';
  }
  if (hostname.endsWith('.com')) {
    return 'USD';
  }
  return 'EUR';
}
