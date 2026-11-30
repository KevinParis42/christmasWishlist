'use client';

import Link from 'next/link';
import { useActionState } from 'react';

import { CenteredCard } from '@/frontend/CenteredCard';
import { useLocalizedPath } from '@/frontend/i18n/hooks/useLocalizedPath';
import { useTranslate } from '@/frontend/i18n/hooks/useTranslate';
import { SubmitButton } from '@/frontend/SubmitButton';
import { TextField } from '@/frontend/TextField';
import { FormError } from '@/frontend/users/FormError';
import type { AuthAction } from '@/frontend/users/types';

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
    <CenteredCard title={translate('Log in')}>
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
    </CenteredCard>
  );
}
