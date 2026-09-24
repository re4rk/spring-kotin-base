export type AuthSession = {
  userId: number;
  email: string;
  name: string;
  roles: ('ADMIN' | 'USER')[];
  accessToken: string;
  refreshToken: string;
  loggedInAt: string;
};

export type AuthStorageConfig = {
  /** AsyncStorage key prefix (default `@base/store/`) */
  keyPrefix?: string;
};
