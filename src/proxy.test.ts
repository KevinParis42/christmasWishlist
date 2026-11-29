import { NextRequest } from 'next/server';
import { describe, expect, it } from 'vitest';

import { proxy } from '@/proxy';

describe('proxy', () => {
  it('serves the browser language when no language was picked', () => {
    const frenchBrowserResponse = proxy(
      new NextRequest(
        'https://christmas-wishlist-tawny.vercel.app/wishlists/3',
        { headers: { 'accept-language': 'fr-FR,fr;q=0.9,en;q=0.8' } }
      )
    );

    expect(frenchBrowserResponse.status).toBe(307);
    expect(frenchBrowserResponse.headers.get('location')).toBe(
      'https://christmas-wishlist-tawny.vercel.app/fr/wishlists/3'
    );

    const spacedQualityResponse = proxy(
      new NextRequest(
        'https://christmas-wishlist-tawny.vercel.app/wishlists/3',
        { headers: { 'accept-language': 'de; q=1, fr; level=1; q=0.9' } }
      )
    );

    expect(spacedQualityResponse.headers.get('location')).toBe(
      'https://christmas-wishlist-tawny.vercel.app/fr/wishlists/3'
    );

    const englishBrowserResponse = proxy(
      new NextRequest(
        'https://christmas-wishlist-tawny.vercel.app/wishlists/3',
        { headers: { 'accept-language': 'en-GB,fr;q=0.8' } }
      )
    );

    expect(englishBrowserResponse.headers.get('location')).toBeNull();
    expect(englishBrowserResponse.headers.get('x-middleware-rewrite')).toBe(
      'https://christmas-wishlist-tawny.vercel.app/en/wishlists/3'
    );

    const refusedFrenchResponse = proxy(
      new NextRequest(
        'https://christmas-wishlist-tawny.vercel.app/wishlists/3',
        { headers: { 'accept-language': 'de-DE, fr;q=0' } }
      )
    );

    expect(refusedFrenchResponse.headers.get('location')).toBeNull();
    expect(refusedFrenchResponse.headers.get('x-middleware-rewrite')).toBe(
      'https://christmas-wishlist-tawny.vercel.app/en/wishlists/3'
    );

    const unsupportedBrowserResponse = proxy(
      new NextRequest(
        'https://christmas-wishlist-tawny.vercel.app/wishlists/3',
        { headers: { 'accept-language': 'de-DE,de;q=0.9' } }
      )
    );

    expect(unsupportedBrowserResponse.headers.get('location')).toBeNull();
    expect(unsupportedBrowserResponse.headers.get('x-middleware-rewrite')).toBe(
      'https://christmas-wishlist-tawny.vercel.app/en/wishlists/3'
    );
  });

  it('prefers the language picked in the cookie over the browser one', () => {
    const frenchCookieResponse = proxy(
      new NextRequest(
        'https://christmas-wishlist-tawny.vercel.app/wishlists/3',
        {
          headers: {
            'accept-language': 'en-GB,en;q=0.9',
            cookie: 'language=fr',
          },
        }
      )
    );

    expect(frenchCookieResponse.status).toBe(307);
    expect(frenchCookieResponse.headers.get('location')).toBe(
      'https://christmas-wishlist-tawny.vercel.app/fr/wishlists/3'
    );

    const englishCookieResponse = proxy(
      new NextRequest(
        'https://christmas-wishlist-tawny.vercel.app/wishlists/3',
        {
          headers: {
            'accept-language': 'fr-FR,fr;q=0.9',
            cookie: 'language=en',
          },
        }
      )
    );

    expect(englishCookieResponse.headers.get('location')).toBeNull();
    expect(englishCookieResponse.headers.get('x-middleware-rewrite')).toBe(
      'https://christmas-wishlist-tawny.vercel.app/en/wishlists/3'
    );
  });

  it('keeps server actions and client navigations of an english page in english', () => {
    const serverActionResponse = proxy(
      new NextRequest(
        'https://christmas-wishlist-tawny.vercel.app/wishlists/3',
        {
          headers: { cookie: 'language=fr', 'next-action': '7f3a9c' },
          method: 'POST',
        }
      )
    );

    expect(serverActionResponse.headers.get('location')).toBeNull();
    expect(serverActionResponse.headers.get('x-middleware-rewrite')).toBe(
      'https://christmas-wishlist-tawny.vercel.app/en/wishlists/3'
    );

    const clientNavigationResponse = proxy(
      new NextRequest(
        'https://christmas-wishlist-tawny.vercel.app/wishlists/3',
        { headers: { cookie: 'language=fr', rsc: '1' } }
      )
    );

    expect(clientNavigationResponse.headers.get('location')).toBeNull();
    expect(clientNavigationResponse.headers.get('x-middleware-rewrite')).toBe(
      'https://christmas-wishlist-tawny.vercel.app/en/wishlists/3'
    );
  });

  it('serves a french page as is, whatever the cookie says', () => {
    const response = proxy(
      new NextRequest(
        'https://christmas-wishlist-tawny.vercel.app/fr/wishlists/3',
        { headers: { cookie: 'language=en' } }
      )
    );

    expect(response.headers.get('location')).toBeNull();
    expect(response.headers.get('x-middleware-rewrite')).toBeNull();
    expect(response.cookies.get('language')).toBeUndefined();
  });

  it('serves and remembers the language picked in the language switcher, even when the browser prefers another one', () => {
    const englishPickResponse = proxy(
      new NextRequest(
        'https://christmas-wishlist-tawny.vercel.app/wishlists/3?language=en',
        { headers: { 'accept-language': 'fr-FR,fr;q=0.9' } }
      )
    );

    expect(englishPickResponse.headers.get('location')).toBeNull();
    expect(englishPickResponse.headers.get('x-middleware-rewrite')).toBe(
      'https://christmas-wishlist-tawny.vercel.app/en/wishlists/3?language=en'
    );
    expect(englishPickResponse.cookies.get('language')?.value).toBe('en');

    const frenchPickResponse = proxy(
      new NextRequest(
        'https://christmas-wishlist-tawny.vercel.app/fr/wishlists/3?language=fr',
        { headers: { cookie: 'language=en' } }
      )
    );

    expect(frenchPickResponse.headers.get('location')).toBeNull();
    expect(frenchPickResponse.headers.get('x-middleware-rewrite')).toBeNull();
    expect(frenchPickResponse.cookies.get('language')?.value).toBe('fr');
  });

  it('moves a picked language to its own path before remembering it', () => {
    const response = proxy(
      new NextRequest(
        'https://christmas-wishlist-tawny.vercel.app/fr/wishlists/3?language=en'
      )
    );

    expect(response.status).toBe(307);
    expect(response.headers.get('location')).toBe(
      'https://christmas-wishlist-tawny.vercel.app/wishlists/3?language=en'
    );
    expect(response.cookies.get('language')).toBeUndefined();
  });
});
