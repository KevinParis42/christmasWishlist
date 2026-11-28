export function getHttpUrlOrNull(value: string | null) {
  if (!value) {
    return null;
  }
  const url = URL.parse(
    /^https?:\/\//i.test(value) ? value : `https://${value}`
  );
  if (!url || (url.protocol !== 'https:' && url.protocol !== 'http:')) {
    return null;
  }
  return url.href;
}
