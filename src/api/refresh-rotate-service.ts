import {
  setGlobalAuthTokens
} from '@/global-state/store/use-global-auth-store';
import { AUTH_SERVER_URL } from '@/routes/constant';
import { AUTH_TOKEN_SESSION_STORAGE } from '@/utils/auth-storage-utils';
import { ApiError, AuthError, NetworkError } from '@/utils/error-utils';
import { handleComprehensiveLogout } from '@/utils/auth-utils';

// 토큰 갱신 중복 방지
let isRefreshing = false;
let refreshPromise: Promise<string | null> | null = null;
export async function refreshAccessToken(): Promise<string | null> {
  if (isRefreshing) return refreshPromise;
  const refreshToken = AUTH_TOKEN_SESSION_STORAGE.getRefreshToken();
  if (!refreshToken) {
    handleComprehensiveLogout();
    throw new AuthError('No refresh token available');
  }
  isRefreshing = true;

  refreshPromise = new Promise(async (resolve, reject) => {
    try {
      const response = await fetch(`${AUTH_SERVER_URL}/refresh-token`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken: refreshToken })
      });

      if (!response.ok) {
        throw new ApiError(
          response.status,
          `Token refresh failed: ${response.statusText}`
        );
      }

      const data = await response.json();
      const newAccessToken = data.jToken as string;
      const newRefreshToken = data.refresh_token as string;

      if (!newAccessToken) {
        throw new AuthError('No new access token received');
      }

      setGlobalAuthTokens({
        accessToken: newAccessToken,
        refreshToken: newRefreshToken
      });
      resolve(newAccessToken);
    } catch (error) {
      handleComprehensiveLogout();
      if (error instanceof TypeError) {
        reject(new NetworkError('Network error during token refresh'));
      } else {
        reject(error);
      }
    } finally {
      isRefreshing = false;
      refreshPromise = null;
    }
  });

  return refreshPromise;
}
