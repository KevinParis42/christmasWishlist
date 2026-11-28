import { getLanguageFromParams } from '@/i18n/getLanguageFromParams';
import { getLocalizedPath } from '@/i18n/utils/getLocalizedPath';
import { register } from '@/users/actions/register';
import { RegisterForm } from '@/users/components/RegisterForm';
import { getSafeReturnPath } from '@/users/utils/getSafeReturnPath';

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
