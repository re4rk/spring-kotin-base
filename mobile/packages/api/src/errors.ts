export const ErrorCode = {
  UNAUTHORIZED: 'UNAUTHORIZED',
  EMAIL_ALREADY_EXISTS: 'EMAIL_ALREADY_EXISTS',
  ACCESS_TOKEN_EXPIRED: 'ACCESS_TOKEN_EXPIRED',
  REFRESH_TOKEN_EXPIRED: 'REFRESH_TOKEN_EXPIRED',
} as const;

export type ErrorCode = (typeof ErrorCode)[keyof typeof ErrorCode];

interface ApiErrorBody {
  code?: string;
  message?: string;
}

export class ApiError extends Error {
  readonly code?: string;
  readonly status?: number;

  constructor(message: string, code?: string, status?: number) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
    this.status = status;
  }
}

export function parseApiError(body: unknown, status?: number): ApiError {
  const error = ((body as { data?: ApiErrorBody })?.data ?? body) as ApiErrorBody;
  const message =
    error.message ?? (status ? `${status}` : '요청 처리 중 오류가 발생했습니다.');

  return new ApiError(message, error.code, status);
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError;
}
