// react-native-mmkv 4 is a native Nitro module; use an in-memory stand-in in tests.
jest.mock('react-native-mmkv', () => ({
  createMMKV: () => {
    const m = new Map();
    return {
      set: (k, v) => void m.set(k, v),
      getString: k => (typeof m.get(k) === 'string' ? m.get(k) : undefined),
      getNumber: k => (typeof m.get(k) === 'number' ? m.get(k) : undefined),
      getBoolean: k => (typeof m.get(k) === 'boolean' ? m.get(k) : undefined),
      contains: k => m.has(k),
      remove: k => m.delete(k),
      getAllKeys: () => [...m.keys()],
      clearAll: () => m.clear(),
    };
  },
}));
