import { getLanguageFromParams } from '@/i18n/getLanguageFromParams';
import { getLocalizedPath } from '@/i18n/utils/getLocalizedPath';
import { logIn } from '@/users/actions/logIn';
import { LoginForm } from '@/users/components/LoginForm';
import { getSafeReturnPath } from '@/users/utils/getSafeReturnPath';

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
