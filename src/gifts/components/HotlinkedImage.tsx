import Image from 'next/image';
import type { ComponentProps } from 'react';

export function HotlinkedImage(
  imageProps: Omit<
    ComponentProps<typeof Image>,
    'referrerPolicy' | 'unoptimized'
  >
) {
  return <Image {...imageProps} referrerPolicy="no-referrer" unoptimized />;
}
