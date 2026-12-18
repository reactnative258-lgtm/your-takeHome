export function isNonEmptyString(value: string): boolean {
  return value.trim().length > 0;
}

export function exceedsMaxLength(value: string, maxLength: number): boolean {
  return value.trim().length > maxLength;
}
