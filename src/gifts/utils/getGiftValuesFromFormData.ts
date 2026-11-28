import {
  MAXIMUM_GIFT_NOTE_LENGTH,
  MAXIMUM_GIFT_PRICE_LENGTH,
  MAXIMUM_GIFT_TITLE_LENGTH,
} from '@/gifts/constants';
import { getHttpUrlOrNull } from '@/gifts/utils/getHttpUrlOrNull';
import { getTrimmedTextOrNull } from '@/utils/getTrimmedTextOrNull';

export function getGiftValuesFromFormData(formData: FormData) {
  const title = getTrimmedTextOrNull(formData.get('title'));
  if (!title) {
    throw new Error('A gift needs a title');
  }
  return {
    imageUrl: getHttpUrlOrNull(getTrimmedTextOrNull(formData.get('imageUrl'))),
    note:
      getTrimmedTextOrNull(formData.get('note'))?.slice(
        0,
        MAXIMUM_GIFT_NOTE_LENGTH
      ) ?? null,
    price:
      getTrimmedTextOrNull(formData.get('price'))?.slice(
        0,
        MAXIMUM_GIFT_PRICE_LENGTH
      ) ?? null,
    title: title.slice(0, MAXIMUM_GIFT_TITLE_LENGTH),
    url: getHttpUrlOrNull(getTrimmedTextOrNull(formData.get('url'))),
  };
}
