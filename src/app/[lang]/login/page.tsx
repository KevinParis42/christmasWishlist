import { logIn } from '@/backend/users/actions/logIn';
import { getLanguageFromParams } from '@/frontend/i18n/getLanguageFromParams';
import { LoginForm } from '@/frontend/users/components/LoginForm';
import { getLocalizedPath } from '@/shared/i18n/utils/getLocalizedPath';
import { getSafeReturnPath } from '@/shared/users/utils/getSafeReturnPath';

export default async function Login({
  params,
  searchParams,
}: PageProps<'/[lang]/login'>) {
  const { next } = await searchParams;

  return (
    <LoginForm
      logIn={logIn}
      returnPath={
        next
          ? getSafeReturnPath(next)
          : getLocalizedPath(await getLanguageFromParams(params), '/')
      }
    />
  );
}
