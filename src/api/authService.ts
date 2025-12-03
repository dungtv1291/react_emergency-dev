/**
 * @todo
 * refreshToken sessionStorageKey 설정
 * token 만료 상태 값 알아오기
 */

import { handleFetchResponse } from '@/utils/api-utils';
import {
  AUTH_TOKEN_SESSION_STORAGE,
  IS_INVALID_STATUS
} from '@/utils/auth-storage-utils';
import { ApiError, AuthError, NetworkError } from '@/utils/error-utils';
import { refreshAccessToken } from './refresh-rotate-service';

// 인증된 서버 Fetch
export const authFetch = async <T>(
  url: string,
  options: RequestInit = {}
): Promise<T> => {
  const accessToken = AUTH_TOKEN_SESSION_STORAGE.getAccessToken();

  const headers = new Headers(options.headers || {});

  if (accessToken) {
    headers.set('Authorization', `Bearer ${accessToken}`);
  }

  try {
    let response = await fetch(url, { ...options, headers });

    // 401 처리
    if (response.status === IS_INVALID_STATUS) {
      try {
        const newAccessToken = await refreshAccessToken();
        if (!newAccessToken) {
          throw new AuthError(
            'auth-service.ts ->Failed to obtain new access token'
          );
        }

        headers.set('Authorization', `Bearer ${newAccessToken}`);
        response = await fetch(url, { ...options, headers });

        return await handleFetchResponse(response);
      } catch (error) {
        console.error('Token refresh failed:', error);
        throw error;
      }
    }

    return await handleFetchResponse(response);
  } catch (error) {
    if (
      error instanceof AuthError ||
      error instanceof NetworkError ||
      error instanceof ApiError
    ) {
      throw error;
    }

    throw new Error('Unexpected error occurred.');
  }
};
