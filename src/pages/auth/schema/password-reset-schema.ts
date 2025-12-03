import { z } from 'zod';
import { AUTH_PURPOSE, AUTH_SMS_OS_TYPE } from '../const/const-auth';

export const passwordResetFormSchema = z
  .object({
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
      .min(6, { message: '인증번호는 6자리입니다.' }),
      password: z
      .string({
        message: '비밀번호를 입력해주세요'
      })
      .min(8, {
        message: '비밀번호는 8자리 이상입니다'
      })
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+=\[\]{};':"\\|,.<>/?]).{8,}$/,
        {
          message:
            '비밀번호는 8자리 이상, 대문자, 소문자, 숫자, 특수문자를 모두 포함해야 합니다'
        }
      ),
    confirmPassword: z
      .string({
        message: '비밀번호를 입력해주세요'
      })
      .min(8, { message: '비밀번호는 8자리 이상입니다' })
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+=\[\]{};':"\\|,.<>/?]).{8,}$/,
        {
          message:
            '비밀번호는 8자리 이상, 대문자, 소문자, 숫자, 특수문자를 모두 포함해야 합니다'
        }
      )
      .nonempty(),
    smsId: z.string(),
    certifyCode: z.boolean().default(false)
  })
  .superRefine((data, ctx) => {
    if (data.password !== data.confirmPassword) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: '비밀번호가 일치하지 않습니다',
        path: ['confirmPassword']
      });
    }
    if (!data.smsId) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: '비밀번호가 일치하지 않습니다',
        path: ['verificationCode']
      });
    }
  });

export type PasswordResetFormSchema = z.infer<typeof passwordResetFormSchema>;

export const passwordResetSchema = {
  request: z.object({
    mobile: z
      .string()
      .min(10, { message: '전화번호를 입력해주세요' })
      .max(11, { message: '전화번호는 10~11자리입니다.' }),
    os: z.string().default(AUTH_SMS_OS_TYPE.WEB), // 임의로 넣어도 됨
    signature: z.string().default(AUTH_SMS_OS_TYPE.SIGNAUTRE), // 임의로 넣어도 됨
    isTest: z.boolean().default(false), // false로 해야 실제 문자 발송
    purpose: z.literal(AUTH_PURPOSE.RESET_PASSWORD)
  }),
  checkCode: z.object({
    smsId: z.string(),
    certifyCode: z.string(),
    purpose: z.literal(AUTH_PURPOSE.RESET_PASSWORD)
  })
};

export type PasswordResetVerificationPhoneNumberRequestSchema = z.infer<
  typeof passwordResetSchema.request
>;
export type PasswordResetCheckCodeRequestSchema = z.infer<
  typeof passwordResetSchema.checkCode
>;

export const passwordResetRequestSchema = z.object({
  phoneNum: z.string(),
  password: z.string()
});

export type PasswordResetRequestSchema = z.infer<
  typeof passwordResetRequestSchema
>;
