export function getPriceAmountOrNull(price: string | null) {
  const digits = price?.match(/\d[\d\s.,]*/)?.[0].replace(/\s/g, '');
  if (!digits) {
    return null;
  }
  const [, integerPart, decimalPart] = digits.match(
    /^(.*?)(?:[.,](\d{1,2}))?$/
  ) ?? [digits, digits, undefined];
  return Number(`${integerPart.replace(/[.,]/g, '')}.${decimalPart ?? '0'}`);
}
