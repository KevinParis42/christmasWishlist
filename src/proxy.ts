import { type NextRequest, NextResponse } from 'next/server';

import { LANGUAGE_SEARCH_PARAMETER } from '@/shared/i18n/constants';
import type { Language } from '@/shared/i18n/types';
import { getLocalizedPath } from '@/shared/i18n/utils/getLocalizedPath';
import { isLanguage } from '@/shared/i18n/utils/isLanguage';
import { removePrefix } from '@/shared/i18n/utils/removePrefix';

const LANGUAGE_COOKIE_NAME = 'language';

const ONE_YEAR_IN_SECONDS = 60 * 60 * 24 * 365;

function isPathUnder(pathname: string, prefix: string) {
  return pathname === prefix || pathname.startsWith(`${prefix}/`);
}

function isDocumentNavigation(request: NextRequest) {
  return (
    request.method === 'GET' &&
    !request.headers.has('rsc') &&
    !request.headers.has('next-action')
  );
}

function getQuality(parameters: string[]) {
  const quality = Number(
    parameters
      .find((parameter) => parameter.startsWith('q='))
      ?.slice('q='.length) ?? 1
  );
  return Number.isFinite(quality) ? quality : 1;
}

function getBrowserLanguage(acceptLanguage: string) {
  return acceptLanguage
    .split(',')
    .map((entry) => {
      const [tag = '', ...parameters] = entry
        .split(';')
        .map((part) => part.trim());
      return {
        language: tag.split('-')[0]?.toLowerCase() ?? '',
        quality: getQuality(parameters),
      };
    })
    .filter((choice) => choice.quality > 0)
    .toSorted((first, second) => second.quality - first.quality)
    .map((choice) => choice.language)
    .find(isLanguage);
}

function getPreferredLanguage(request: NextRequest): Language {
  const cookieLanguage = request.cookies.get(LANGUAGE_COOKIE_NAME)?.value;
  if (cookieLanguage !== undefined && isLanguage(cookieLanguage)) {
    return cookieLanguage;
  }
  return (
    getBrowserLanguage(request.headers.get('accept-language') ?? '') ?? 'en'
  );
}

function serveLanguage(request: NextRequest, language: Language) {
  if (language === 'fr') {
    return NextResponse.next();
  }
  const url = request.nextUrl.clone();
  url.pathname = url.pathname === '/' ? '/en' : `/en${url.pathname}`;
  return NextResponse.rewrite(url);
}

function servePickedLanguage(request: NextRequest, language: Language) {
  const url = request.nextUrl.clone();
  url.pathname = getLocalizedPath(language, removePrefix(url.pathname));
  if (url.pathname !== request.nextUrl.pathname) {
    return NextResponse.redirect(url);
  }
  const response = serveLanguage(request, language);
  response.cookies.set(LANGUAGE_COOKIE_NAME, language, {
    maxAge: ONE_YEAR_IN_SECONDS,
    path: '/',
    sameSite: 'lax',
  });
  return response;
}

export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  if (isPathUnder(pathname, '/en')) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice('/en'.length) || '/';
    return NextResponse.redirect(url, 308);
  }

  const pickedLanguage = searchParams.get(LANGUAGE_SEARCH_PARAMETER);
  if (pickedLanguage !== null && isLanguage(pickedLanguage)) {
    return servePickedLanguage(request, pickedLanguage);
  }
  if (isPathUnder(pathname, '/fr')) {
    return serveLanguage(request, 'fr');
  }
  if (isDocumentNavigation(request) && getPreferredLanguage(request) === 'fr') {
    const url = request.nextUrl.clone();
    url.pathname = getLocalizedPath('fr', pathname);
    return NextResponse.redirect(url);
  }
  return serveLanguage(request, 'en');
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|.*\\..*).*)'],
};
