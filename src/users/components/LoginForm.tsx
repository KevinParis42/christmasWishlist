'use client';

import Link from 'next/link';
import { useActionState } from 'react';

import { SubmitButton } from '@/components/SubmitButton';
import { TextField } from '@/components/TextField';
import { useLocalizedPath } from '@/i18n/useLocalizedPath';
import { useTranslate } from '@/i18n/useTranslate';
import { AuthCard } from '@/users/components/AuthCard';
import { FormError } from '@/users/components/FormError';
import type { AuthAction } from '@/users/types';

export function LoginForm({
  logIn,
  returnPath,
}: {
  logIn: AuthAction;
  returnPath: string;
}) {
  const translate = useTranslate();
  const localizePath = useLocalizedPath();
  const [{ errorKey }, submitLogIn] = useActionState(logIn, {
    errorKey: null,
  });

  return (
    <AuthCard title={translate('Log in')}>
      <form action={submitLogIn} className="flex flex-col gap-3">
        <input name="next" type="hidden" value={returnPath} />
        <TextField
          autoComplete="username"
          label={translate('Username')}
          name="username"
          required
        />
        <TextField
          autoComplete="current-password"
          label={translate('Password')}
          name="password"
          required
          type="password"
        />
        <FormError errorKey={errorKey} />
        <SubmitButton>{translate('Log in')}</SubmitButton>
      </form>
      <p className="text-sm">
        {translate('No account yet?')}{' '}
        <Link
          className="underline"
          href={localizePath(
            `/register?next=${encodeURIComponent(returnPath)}`
          )}
        >
          {translate('Create an account')}
        </Link>
      </p>
    </AuthCard>
  );
}
