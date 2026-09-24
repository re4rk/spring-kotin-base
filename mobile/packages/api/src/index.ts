export { ApiError, ErrorCode, isApiError, parseApiError } from './errors';
export type { ErrorCode as ApiErrorCode } from './errors';

export { createApiClient, type ApiClientConfig } from './client';

export { authApi, mockAuthApi } from './auth';
export type {
  LoginRequest,
  RegisterRequest,
  RefreshTokenRequest,
  TokenResponse,
  UserResponse,
} from './auth';
