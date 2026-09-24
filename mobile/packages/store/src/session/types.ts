export type AuthSession = {
  email: string;
  loggedInAt: string;
};

export type AuthStorageConfig = {
  /** AsyncStorage key prefix (default `@base/store/`) */
  keyPrefix?: string;
};
