export const sessionStorageUtil = {
  get: <T>(key: string, defaultValue?: T): T | null => {
    try {
      const value = sessionStorage.getItem(key);

      return value ? JSON.parse(value) : defaultValue || null;
    } catch (error) {
      console.error(`SessionStorage Get Error [${key}]:`, error);
      return defaultValue || null;
    }
  },

  set: (key: string, value: unknown) => {
    try {
      sessionStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`SessionStorage Set Error [${key}]:`, error);
    }
  },

  remove: (key: string) => {
    try {
      sessionStorage.removeItem(key);
    } catch (error) {
      console.error(`SessionStorage Remove Error [${key}]:`, error);
    }
  },
  setOrRemove: (key: string, values: unknown[]) => {
    values.length > 0
      ? sessionStorageUtil.set(key, values)
      : sessionStorageUtil.remove(key);
  }
};
