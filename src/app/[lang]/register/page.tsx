import { register } from '@/backend/users/actions/register';
import { getLanguageFromParams } from '@/frontend/i18n/getLanguageFromParams';
import { RegisterForm } from '@/frontend/users/components/RegisterForm';
import { getLocalizedPath } from '@/shared/i18n/utils/getLocalizedPath';
import { getSafeReturnPath } from '@/shared/users/utils/getSafeReturnPath';

export default async function Register({
  params,
  searchParams,
}: PageProps<'/[lang]/register'>) {
  const { next } = await searchParams;

  return (
    <RegisterForm
      register={register}
      returnPath={
        next
          ? getSafeReturnPath(next)
          : getLocalizedPath(await getLanguageFromParams(params), '/')
      }
    />
  );
}
