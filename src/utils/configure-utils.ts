import { refreshAccessToken } from '@/api/refresh-rotate-service';
import { clearTokensWithLogout } from '@/global-state/store/use-global-auth-store';
import { IS_INVALID_STATUS } from '@/utils/auth-storage-utils';
import { ApiError } from '@/utils/error-utils';
import { clearMenuDataOnLogout } from '@/utils/menu-storage-utils';
import { QueryClient } from '@tanstack/react-query';
export const setUpDefaultConfigureQueryClient = (queryClient: QueryClient) => {
  queryClient.setDefaultOptions({
    queries: {
      retry: (failureCount, error) => {
        if (failureCount >= 2) return false;

        if (error instanceof ApiError && error.status === IS_INVALID_STATUS) {
          refreshAccessToken().catch((refreshError) => {
            console.error('Query retry failed:', refreshError);
            clearTokensWithLogout(); // 갱신 실패 시 로그아웃
            clearMenuDataOnLogout();
          });
          return true;
        }
        return false;
      }
    }
  });

  return queryClient;
};
