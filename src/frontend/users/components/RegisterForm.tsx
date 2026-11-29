'use client';

import Link from 'next/link';
import { useActionState } from 'react';

import { SubmitButton } from '@/frontend/components/SubmitButton';
import { TextField } from '@/frontend/components/TextField';
import { useLocalizedPath } from '@/frontend/i18n/useLocalizedPath';
import { useTranslate } from '@/frontend/i18n/useTranslate';
import { AuthCard } from '@/frontend/users/components/AuthCard';
import { FormError } from '@/frontend/users/components/FormError';
import type { AuthAction } from '@/frontend/users/types';
import { MINIMUM_PASSWORD_LENGTH } from '@/shared/users/constants';

export function RegisterForm({
  register,
  returnPath,
}: {
  register: AuthAction;
  returnPath: string;
}) {
  const translate = useTranslate();
  const localizePath = useLocalizedPath();
  const [{ errorKey }, submitRegister] = useActionState(register, {
    errorKey: null,
  });

  return (
    <AuthCard title={translate('Create an account')}>
      <form action={submitRegister} className="flex flex-col gap-3">
        <input name="next" type="hidden" value={returnPath} />
        <TextField
          autoComplete="given-name"
          label={translate('Display name (shown to others)')}
          name="displayName"
          required
        />
        <TextField
          autoComplete="username"
          label={translate('Username')}
          name="username"
          required
        />
        <TextField
          autoComplete="new-password"
          label={translate('Password')}
          minLength={MINIMUM_PASSWORD_LENGTH}
          name="password"
          required
          type="password"
        />
        <FormError errorKey={errorKey} />
        <SubmitButton>{translate('Create my account')}</SubmitButton>
      </form>
      <p className="text-sm">
        {translate('Already have an account?')}{' '}
        <Link
          className="underline"
          href={localizePath(`/login?next=${encodeURIComponent(returnPath)}`)}
        >
          {translate('Log in')}
        </Link>
      </p>
    </AuthCard>
  );
}
