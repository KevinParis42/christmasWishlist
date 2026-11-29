export function removePrefix(pathname: string) {
  if (pathname === '/fr') {
    return '/';
  }
  return pathname.startsWith('/fr/') ? pathname.slice('/fr'.length) : pathname;
}
