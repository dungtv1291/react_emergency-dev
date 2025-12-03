import {
  setPatientHospitalId,
  setPatientUpdaterUser
} from '@/domain/patient/state/store/use-patient-input-field-store';
import { AUTH_TOKEN_SESSION_STORAGE } from '@/utils/auth-storage-utils';
import { create } from 'zustand';
import { GlobalAuthState, GlobalSetAuthSetTokens } from '../types/global-auth';
import { UpdateMemberFormSchema } from '@/pages/auth/schema/update-member-form-scema';

const initialValue = {
  accessToken: null,
  refreshToken: null,
  isAuthenticated: false,
  userInfo: null,
  loginMode: null
};

export const useGlobalAuthStore = create<GlobalAuthState>()(() => initialValue);

// login
export const setGlobalAuthTokens = ({
  accessToken,
  refreshToken = '',
  userInfo,
  loginMode = null
}: GlobalSetAuthSetTokens) => {
  AUTH_TOKEN_SESSION_STORAGE.setAccessToken(accessToken);
  AUTH_TOKEN_SESSION_STORAGE.setRefreshToken(refreshToken);
  if (userInfo) AUTH_TOKEN_SESSION_STORAGE.setUserInfo(userInfo);

  useGlobalAuthStore.setState({
    accessToken,
    refreshToken,
    isAuthenticated: true,
    userInfo: userInfo ?? null,
    loginMode: loginMode ?? null
  });
};

export const setGlobalAuthLoginMode = (loginMode: 'normal' | 'admin') => {
  AUTH_TOKEN_SESSION_STORAGE.setLoginMode(loginMode);
  useGlobalAuthStore.setState({
    ...useGlobalAuthStore.getState(),
    loginMode
  });
};

// initialize
export const initializeGlobalAuth = () => {
  const accessToken = AUTH_TOKEN_SESSION_STORAGE.getAccessToken();
  const refreshToken = AUTH_TOKEN_SESSION_STORAGE.getRefreshToken();
  const userInfo = AUTH_TOKEN_SESSION_STORAGE.getUserInfo();
  const loginMode = AUTH_TOKEN_SESSION_STORAGE.getLoginMode();
  if (!accessToken || !refreshToken || !userInfo) {
    return;
  }

  setPatientUpdaterUser({
    uniqId: userInfo.uniqId,
    name: userInfo.name
  });
  useGlobalAuthStore.setState({
    accessToken,
    refreshToken,
    isAuthenticated: true,
    userInfo,
    loginMode: loginMode as 'normal' | 'admin' | null
  });
  if (userInfo.hospitalId) {
    setPatientHospitalId(userInfo.hospitalId);
  }
};

export const updateGlobalAuthUserInfo = (userInfo: UpdateMemberFormSchema) => {
  const prevUserInfo = useGlobalAuthStore.getState().userInfo;
  if (!prevUserInfo) return;
  const newUserInfo = {
    ...prevUserInfo,
    mobile: userInfo.mobile,
    name: userInfo.memberName,
    email: userInfo.memberEmail,
    departmentId: userInfo.mainDeptId,
    subDepartments: userInfo.subDeptIds as unknown,
  }

  useGlobalAuthStore.setState({
    ...useGlobalAuthStore.getState(),
    userInfo: newUserInfo
  });
  if (newUserInfo) AUTH_TOKEN_SESSION_STORAGE.setUserInfo(newUserInfo);
};

/**
 * server state cache는 useEffect에서 초기화 함
 */
export const clearTokensWithLogout = () => {
  AUTH_TOKEN_SESSION_STORAGE.clearTokens();
  useGlobalAuthStore.setState(initialValue);
};
