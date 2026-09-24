import { ApiError, ErrorCode } from '../errors';

import {
  createMockUser,
  findMockUserByEmail,
  findMockUserById,
  seedMockUsers,
} from './mockStore';
import type { LoginRequest, RegisterRequest, TokenResponse, UserResponse } from './types';

const MOCK_LATENCY_MS = 350;

function delay(ms = MOCK_LATENCY_MS): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

function createMockTokens(userId: number): TokenResponse {
  const nonce = Math.random().toString(36).slice(2, 10);
  return {
    accessToken: `mock-access-${userId}-${nonce}`,
    refreshToken: `mock-refresh-${userId}-${nonce}`,
  };
}

function parseMockAccessToken(token: string): number | null {
  const match = /^mock-access-(\d+)-/.exec(token);
  if (!match) {
    return null;
  }
  const id = Number(match[1]);
  return Number.isFinite(id) ? id : null;
}

seedMockUsers();

/** In-memory mock — TODO: HTTP client로 교체 */
export const mockAuthApi = {
  login: async (data: LoginRequest): Promise<TokenResponse> => {
    await delay();
    const user = findMockUserByEmail(data.email);
    if (!user || user.password !== data.password) {
      throw new ApiError(
        '이메일 또는 비밀번호가 올바르지 않습니다.',
        ErrorCode.UNAUTHORIZED,
        401,
      );
    }
    return createMockTokens(user.id);
  },

  register: async (data: RegisterRequest): Promise<UserResponse> => {
    await delay();
    const existing = findMockUserByEmail(data.email);
    if (existing) {
      throw new ApiError(
        '이미 사용 중인 이메일입니다.',
        ErrorCode.EMAIL_ALREADY_EXISTS,
        409,
      );
    }
    return createMockUser(data);
  },

  me: async (accessToken?: string | null): Promise<UserResponse> => {
    await delay(200);
    if (!accessToken) {
      throw new ApiError('로그인이 필요합니다.', ErrorCode.UNAUTHORIZED, 401);
    }
    const userId = parseMockAccessToken(accessToken);
    if (userId == null) {
      throw new ApiError('유효하지 않은 토큰입니다.', ErrorCode.UNAUTHORIZED, 401);
    }
    const user = findMockUserById(userId);
    if (!user) {
      throw new ApiError('사용자를 찾을 수 없습니다.', ErrorCode.UNAUTHORIZED, 401);
    }
    return user;
  },

  refresh: async (): Promise<TokenResponse> => {
    // TODO: refreshToken POST /auth/refresh
    await delay();
    throw new ApiError('Mock refresh 미구현', ErrorCode.REFRESH_TOKEN_EXPIRED, 501);
  },
};
