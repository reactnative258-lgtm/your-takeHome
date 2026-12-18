jest.mock('@react-native-async-storage/async-storage', () => {
  const memoryStorage = new Map();
  return {
    __esModule: true,
    default: {
      getItem: jest.fn(async key =>
        memoryStorage.has(key) ? memoryStorage.get(key) : null,
      ),
      setItem: jest.fn(async (key, value) => {
        memoryStorage.set(key, value);
      }),
      removeItem: jest.fn(async key => {
        memoryStorage.delete(key);
      }),
      getAllKeys: jest.fn(async () => Array.from(memoryStorage.keys())),
      clear: jest.fn(async () => {
        memoryStorage.clear();
      }),
    },
  };
});

jest.mock(
  'react-native-safe-area-context',
  () => require('react-native-safe-area-context/jest/mock').default,
);
