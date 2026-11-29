export function getTrimmedTextOrNull(value: FormDataEntryValue | null) {
  if (typeof value !== 'string') {
    return null;
  }
  return value.trim() || null;
}
