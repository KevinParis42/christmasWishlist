import {
  CURRENCIES,
  DEFAULT_CURRENCY,
  MAXIMUM_GIFT_NOTE_LENGTH,
  MAXIMUM_GIFT_TITLE_LENGTH,
} from '@/gifts/constants';
import { getHttpUrlOrNull } from '@/gifts/utils/getHttpUrlOrNull';
import { getPriceOrNull } from '@/gifts/utils/getPriceOrNull';
import { getTrimmedTextOrNull } from '@/utils/getTrimmedTextOrNull';

export function getGiftValuesFromFormData(formData: FormData) {
  const title = getTrimmedTextOrNull(formData.get('title'));
  if (!title) {
    throw new Error('A gift needs a title');
  }
  return {
    currency:
      CURRENCIES.find((currency) => currency === formData.get('currency')) ??
      DEFAULT_CURRENCY,
    imageUrl: getHttpUrlOrNull(getTrimmedTextOrNull(formData.get('imageUrl'))),
    note:
      getTrimmedTextOrNull(formData.get('note'))?.slice(
        0,
        MAXIMUM_GIFT_NOTE_LENGTH
      ) ?? null,
    price: getPriceOrNull(formData.get('price')),
    title: title.slice(0, MAXIMUM_GIFT_TITLE_LENGTH),
    url: getHttpUrlOrNull(getTrimmedTextOrNull(formData.get('url'))),
  };
}
