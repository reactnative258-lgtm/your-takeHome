import en from './en.json';

type NestedDictionary = Record<string, unknown>;

const dictionary: NestedDictionary = en;

export function t(key: string): string {
  const parts = key.split('.');
  let current: unknown = dictionary;

  for (const part of parts) {
    if (
      current !== null &&
      typeof current === 'object' &&
      part in (current as NestedDictionary)
    ) {
      current = (current as NestedDictionary)[part];
    } else {
      return key;
    }
  }

  return typeof current === 'string' ? current : key;
}
