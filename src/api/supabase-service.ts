import {
  SUPABASE_ANON_KEY,
  SUPABASE_URL
} from '@/components/@global/global-supabase-consumer-realtime';
import { handleFetchResponse } from '@/utils/api-utils';
import {
  AUTH_TOKEN_SESSION_STORAGE,
  IS_INVALID_STATUS
} from '@/utils/auth-storage-utils';
import { ApiError, AuthError, NetworkError } from '@/utils/error-utils';
import { refreshAccessToken } from './refresh-rotate-service';

export const fetchSupabase = async <T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> => {
  const accessToken = AUTH_TOKEN_SESSION_STORAGE.getAccessToken();
  const headers = new Headers(options.headers || {});

  headers.set('apiKey', SUPABASE_ANON_KEY);
  if (accessToken) {
    headers.set('Authorization', `Bearer ${accessToken}`);
  }

  try {
    let response = await fetch(`${SUPABASE_URL}/rest/v1/${endpoint}`, {
      ...options,
      headers
    });

    // 401 처리
    if (response.status === IS_INVALID_STATUS) {
      try {
        const newAccessToken = await refreshAccessToken();
        if (!newAccessToken) {
          throw new AuthError(
            'supabaseService.ts ->  Failed to obtain new access token'
          );
        }

        headers.set('Authorization', `Bearer ${newAccessToken}`);
        response = await fetch(`${SUPABASE_URL}/rest/v1/${endpoint}`, {
          ...options,
          headers
        });

        return await handleFetchResponse(response);
      } catch (error) {
        console.error('supabaseService.ts -> Token refresh failed:', error);
        throw error;
      }
    }

    return await handleFetchResponse(response);
  } catch (error) {
    {
      if (
        error instanceof AuthError ||
        error instanceof NetworkError ||
        error instanceof ApiError
      ) {
        throw error;
      }

      throw new Error('supabaseService.ts -> Unexpected error occurred.');
    }
  }
};
