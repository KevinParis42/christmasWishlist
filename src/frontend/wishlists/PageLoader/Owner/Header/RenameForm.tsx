'use client';

import { useActionState } from 'react';

import { useTranslate } from '@/frontend/i18n/hooks/useTranslate';
import { SubmitButton } from '@/frontend/SubmitButton';
import { TextField } from '@/frontend/TextField';
import { Button } from '@/frontend/wishlists/PageLoader/Button';
import { useWishlists } from '@/frontend/wishlists/Provider';
import { MAXIMUM_WISHLIST_TITLE_LENGTH } from '@/shared/wishlists/constants';
import type { RenameFormState, Wishlist } from '@/shared/wishlists/types';

export function RenameForm({
  onClose,
  wishlist,
}: {
  onClose: () => void;
  wishlist: Wishlist;
}) {
  const translate = useTranslate();
  const { renameWishlist } = useWishlists();
  const [{ errorKey }, submitRename] = useActionState(
    async (
      _previousState: RenameFormState,
      formData: FormData
    ): Promise<RenameFormState> => {
      try {
        const renameState = await renameWishlist(wishlist.id, formData);
        if (!renameState.errorKey) {
          onClose();
        }
        return renameState;
      } catch {
        return { errorKey: 'Something went wrong, please try again' };
      }
    },
    { errorKey: null }
  );

  return (
    <form action={submitRename} className="flex flex-col gap-2">
      <div className="flex flex-wrap items-end gap-2">
        <TextField
          defaultValue={wishlist.title}
          label={translate('List name')}
          maxLength={MAXIMUM_WISHLIST_TITLE_LENGTH}
          name="title"
          required
        />
        <SubmitButton>{translate('Save')}</SubmitButton>
        <Button onClick={onClose}>{translate('Cancel')}</Button>
      </div>
      {errorKey && (
        <p className="text-sm text-berry" role="alert">
          {translate(errorKey)}
        </p>
      )}
    </form>
  );
}
