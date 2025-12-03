import { SignInResponseSchema } from '@/pages/auth/schema/signin-schema';

export interface GlobalAuthState {
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  userInfo: SignInResponseSchema['userInfo'] | null;
  loginMode: 'normal' | 'admin' | null;
}

export interface GlobalSetAuthSetTokens {
  accessToken: string;
  refreshToken: string;
  userInfo?: SignInResponseSchema['userInfo'] | null;
  loginMode?: 'normal' | 'admin' | null;
}
