export type ApiClientConfig = {
  /** TODO: EXPO_PUBLIC_API_URL 등 앱 env에서 주입 */
  baseUrl?: string;
};

/**
 * TODO: Bearer 토큰·401 refresh queue·`parseApiError` 연동 HTTP client
 */
export function createApiClient(_config: ApiClientConfig = {}) {
  return {
    // placeholder for future request()
  };
}
