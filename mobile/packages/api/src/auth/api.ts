import { mockAuthApi } from './mockAuthApi';

/**
 * Auth HTTP API.
 *
 * TODO: `createClient` + fetch (`/auth/login`, `/auth/register`, `/users/me`, …)
 * — frontend `packages/api/base/src/auth/api.ts` 와 동일 엔드포인트·타입 유지.
 */
export const authApi = mockAuthApi;
