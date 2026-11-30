/**
 * Offline-first persistence. Learner progress is stored on-device in SQLite
 * (expo-sqlite's key-value store). If SQLite is unavailable (e.g. unit tests)
 * we fall back to memory so the app still runs.
 */
import type { StateStorage } from 'zustand/middleware';

const memory = new Map<string, string>();

const memoryStorage: StateStorage = {
  getItem: (k) => memory.get(k) ?? null,
  setItem: (k, v) => {
    memory.set(k, v);
  },
  removeItem: (k) => {
    memory.delete(k);
  },
};

function createSqliteStorage(): StateStorage {
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { Storage } = require('expo-sqlite/kv-store') as typeof import('expo-sqlite/kv-store');
    return {
      getItem: (k) => Storage.getItemAsync(k),
      setItem: (k, v) => Storage.setItemAsync(k, v),
      removeItem: async (k) => {
        await Storage.removeItemAsync(k);
      },
    };
  } catch {
    return memoryStorage;
  }
}

const isTest =
  (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env?.NODE_ENV === 'test';

export const appStorage: StateStorage = isTest ? memoryStorage : createSqliteStorage();
