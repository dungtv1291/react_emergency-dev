/**
 * @todo
 * refreshToken sessionStorageKey 설정
 * token 만료 상태 값 알아오기
 */

import { SignInResponseSchema } from '@/pages/auth/schema/signin-schema';
import { sessionStorageUtil } from './storage-utils';

export const IS_INVALID_STATUS = 401;

export const authSessionAccessTokenKey = 'ACCESS_TOKEN';
export const authSessionRefreshTokenKey = 'REFRESH_TOKEN';
export const authSessionUserInfo = 'USER_INFO';
export const authSessionLoginMode = 'LOGIN_MODE';
// 토큰 저장 및 관리
export const AUTH_TOKEN_SESSION_STORAGE = {
  getAccessToken: () => sessionStorage.getItem(authSessionAccessTokenKey),
  setAccessToken: (token: string) =>
    sessionStorage.setItem(authSessionAccessTokenKey, token),
  getRefreshToken: () => sessionStorage.getItem(authSessionRefreshTokenKey),
  setRefreshToken: (token: string) =>
    sessionStorage.setItem(authSessionRefreshTokenKey, token),

  getUserInfo: (): SignInResponseSchema['userInfo'] | null =>
    sessionStorageUtil.get(authSessionUserInfo),
  setUserInfo: (userInfo: SignInResponseSchema['userInfo']) =>
    sessionStorageUtil.set(authSessionUserInfo, userInfo),
  getLoginMode: () => sessionStorageUtil.get(authSessionLoginMode),
  setLoginMode: (loginMode: 'normal' | 'admin') =>
    sessionStorageUtil.set(authSessionLoginMode, loginMode),
  clearTokens: () => {
    sessionStorage.removeItem(authSessionAccessTokenKey);
    sessionStorage.removeItem(authSessionRefreshTokenKey);
    sessionStorage.removeItem(authSessionUserInfo);
    sessionStorage.removeItem(authSessionLoginMode);
  }
};
