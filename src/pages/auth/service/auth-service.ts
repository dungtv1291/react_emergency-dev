import {
  AUTH_SERVER_URL,
  SIGNUP_SERVER_URL,
  SMS_SERVER_URL
} from '@/routes/constant';
import {
  FindMemberIdCheckCodeRequestSchema,
  FindMemberIdVerificationPhoneNumberRequestSchema
} from '../schema/find-memberId-form-schema';
import {
  PasswordResetCheckCodeRequestSchema,
  PasswordResetRequestSchema,
  PasswordResetVerificationPhoneNumberRequestSchema
} from '../schema/password-reset-schema';
import { SignInRequestSchema } from '../schema/signin-schema';
import { SignUpRequestSchema } from '../schema/signup-form-schema';
import {
  SignupPhoneVerificationCheckRequestSchema,
  SignupPhoneVerificationRequestSchema
} from '../schema/signup-phone-verification-form-schema';
import { UpdateMemberFormSchema } from '../schema/update-member-form-scema';
import { AUTH_TOKEN_SESSION_STORAGE } from '@/utils/auth-storage-utils';

// sign in
export const handleSignIn = async ({
  email,
  password,
  forceLogin = false
}: SignInRequestSchema) => {
  try {
    const payload = {
      id: email,
      password
    };
    if (forceLogin) {
      (payload as { forceLogin?: boolean }).forceLogin = true;
    }
    const res = await fetch(`${AUTH_SERVER_URL}/login-jwt`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Client-Type': 'web'
      },
      body: JSON.stringify(payload)
    });

    if (!res.ok) throw new Error(`${res.text()} login failed`);
    const result = await res.json();

    return result;
  } catch (e) {
    throw e;
  }
};

// sign up
export const handleSignUp = async (value: SignUpRequestSchema) => {
  const { confirmMemberId, confirmPassword, ...rest } = value;
  const res = await fetch(`${SIGNUP_SERVER_URL}/join`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      ...rest
    })
  });

  if (!res.ok) throw new Error('회원가입 요청 실패');
  const result = await res.json();
  return result;
};

// log out
export const handleLogOut = async () => {
  const res = await fetch(`${AUTH_SERVER_URL}/logout`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${AUTH_TOKEN_SESSION_STORAGE.getAccessToken()}`
    }
  });

  if (!res.ok) throw new Error('로그아웃 요청 실패');
  const result = await res.json();
  return result;
};

export const handleUpdateMember = async (value: UpdateMemberFormSchema) => {
  const res = await fetch(`${SIGNUP_SERVER_URL}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${AUTH_TOKEN_SESSION_STORAGE.getAccessToken()}`
    },
    body: JSON.stringify(value)
  });
  if (!res.ok) throw new Error('회원정보 수정 요청 실패');
  const result = await res.json();
  return result;
};

export const handleHospitalChange = async (hospitalId: string) => {
  const res = await fetch(`${AUTH_SERVER_URL}/hospital-change`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Client-Type': 'web',
      Authorization: `Bearer ${AUTH_TOKEN_SESSION_STORAGE.getAccessToken()}`
    },
    body: JSON.stringify({ hospitalId })
  });
  if (!res.ok) throw new Error('병원 변경 요청 실패');
  const result = await res.json();
  return result;
};

//휴대폰 인증 API
export const signupPhoneVerificationAPI = {
  // 문자인증코드 발송 요청
  request: async (
    value: SignupPhoneVerificationRequestSchema
  ): Promise<string> => {
    try {
      const res = await fetch(`${SMS_SERVER_URL}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(value)
      });

      if (!res.ok) {
        const errorBody = await res.json();
        const error = new Error(
          JSON.stringify({
            message: errorBody.message || '문자인증 실패',
            status: res.status,
            statusText: res.statusText
          })
        );
        throw error;
      }
      const result = await res.json();

      return result;
    } catch (err) {
      console.log('err', err);
      throw err;
    }
  },
  // 문자인증 확인용
  checkCode: async (value: SignupPhoneVerificationCheckRequestSchema) => {
    try {
      const res = await fetch(`${SMS_SERVER_URL}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(value)
      });

      if (!res.ok) throw new Error('문자 인증 확인 실패');
      const result = await res.json();
      return result;
    } catch (err) {
      throw err;
    }
  }
};

export const passwordResetAPI = {
  request: async (value: PasswordResetVerificationPhoneNumberRequestSchema) => {
    try {
      const res = await fetch(`${SMS_SERVER_URL}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(value)
      });
      if (!res.ok) throw new Error(res.status.toString());
      const result = await res.json();
      return result;
    } catch (err) {
      throw err;
    }
  },
  checkCode: async (value: PasswordResetCheckCodeRequestSchema) => {
    try {
      const res = await fetch(`${SMS_SERVER_URL}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(value)
      });

      if (!res.ok) throw new Error('문자 인증 확인 실패');
      const result = await res.json();
      return result;
    } catch (err) {
      throw err;
    }
  },
  resetPassword: async (value: PasswordResetRequestSchema) => {
    try {
      const res = await fetch(`${SIGNUP_SERVER_URL}/password`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(value)
      });

      if (!res.ok) throw new Error('비밀번호 재설정 실패');
      const result = await res.json();
      return result;
    } catch (err) {
      throw err;
    }
  }
};

// 아이디 찾기
export const findMemberIdAPI = {
  // 휴대폰 번호 인증번호 발송
  requestPhoneVerification: async (
    value: FindMemberIdVerificationPhoneNumberRequestSchema
  ) => {
    try {
      const res = await fetch(`${SMS_SERVER_URL}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(value)
      });
      if (!res.ok) throw new Error(res.status.toString());
      const result = await res.json();
      return result;
    } catch (err) {
      throw err;
    }
  },
  // 휴대폰 번호 인증번호 확인
  checkCode: async (value: FindMemberIdCheckCodeRequestSchema) => {
    try {
      const res = await fetch(`${SMS_SERVER_URL}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(value)
      });
      if (!res.ok) throw new Error('문자 인증 확인 실패');
      const result = await res.json();
      return result;
    } catch (err) {
      throw err;
    }
  }
};
