export function getSafeReturnPath(returnPath: unknown) {
  if (typeof returnPath !== 'string') {
    return '/';
  }
  if (!returnPath.startsWith('/') || returnPath.startsWith('//')) {
    return '/';
  }
  if (returnPath.includes('\\')) {
    return '/';
  }
  return returnPath;
}
