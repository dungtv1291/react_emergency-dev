import { GlobalError } from '@/components/@global/global-error';
import { openGlobalAlertDialog } from '@/global-state/store/use-glabal-alert-dialog';
import { ZodError } from 'zod';

export type CustomError = AuthError | NetworkError | ApiError;
/**
 * @description
 * AuthError: 401 에러 (토큰 만료, 로그인 필요)
 */
export class AuthError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'AuthError';
  }
}
/**
 * @description
 * NetworkError: 네트워크 오류
 */
export class NetworkError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'NetworkError';
  }
}

/**
 * @description
 * ApiError: API 요청 오류
 */
export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export const handleUseQueryError = (error: unknown) => {
  if (error instanceof Error) {
    console.log('error:', error);
  }

  if (error instanceof ZodError) {
    console.log('Zod error:', error);
  }

  if (error instanceof NetworkError) {
    console.log('Network Error:', error);
    openGlobalAlertDialog(GlobalError);
  }

  if (error instanceof AuthError) {
    console.log('Auth Error:', error);
    openGlobalAlertDialog(GlobalError);
  }

  if (error instanceof ApiError) {
    console.log('Api Error:', error.status);
  }

  return false;
};
