import { z } from 'zod';
import { AUTH_PURPOSE } from '../const/const-auth';

// form schema
export const signupPhoneVerificationFormSchema = z.object({
  phoneNumber: z
    .string({ message: '전화번호를 입력해주세요' })
    .min(10, { message: '전화번호를 입력해주세요' })
    .max(11, { message: '전화번호는 10~11자리입니다.' })
    // '-' 제외한 번호만 입력
    .regex(/^01(?:0|1|[6-9])(?:\d{3}|\d{4})\d{4}$/, {
      message: '올바른 휴대폰 번호 형식이 아닙니다'
    }),
  verificationCode: z
    .string({ message: '인증번호를 입력해주세요' })
    .min(6, { message: '인증번호는 6자리입니다.' })
});

export type SignupPhoneVerificationFormSchema = z.infer<
  typeof signupPhoneVerificationFormSchema
>;

// API 스키마
export const signupPhoneVerificationSchema = {
  // 문자인증코드 발송 요청 스키마
  requestPhoneVerification: z.object({
    mobile: z
      .string()
      .min(10, { message: '전화번호를 입력해주세요' })
      .max(11, { message: '전화번호는 10~11자리입니다.' }),
    os: z.string().default('ios'), // 임의로 넣어도 됨
    signature: z.string().default(''), // 임의로 넣어도 됨
    isTest: z.boolean().default(false), // false로 해야 실제 문자 발송
    purpose: z.nativeEnum(AUTH_PURPOSE).default(AUTH_PURPOSE.SIGN_UP)
  }),
  // 문자인증 확인용 스키마
  checkPhoneVerification: z.object({
    smsId: z.string(),
    certifyCode: z.string(),
    purpose: z.nativeEnum(AUTH_PURPOSE)
  })
};

export type SignupPhoneVerificationRequestSchema = z.infer<
  typeof signupPhoneVerificationSchema.requestPhoneVerification
>;

export type SignupPhoneVerificationCheckRequestSchema = z.infer<
  typeof signupPhoneVerificationSchema.checkPhoneVerification
>;
