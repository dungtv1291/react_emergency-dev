import { z } from 'zod';
import { AUTH_PURPOSE, AUTH_SMS_OS_TYPE } from '../const/const-auth';

export const findMemberIdFormSchema = z
  .object({
    phoneNumber: z
      .string()
      .min(10, { message: '전화번호를 입력해주세요' })
      .max(11, { message: '전화번호는 10~11자리입니다.' })
      .regex(/^01(?:0|1|[6-9])(?:\d{3}|\d{4})\d{4}$/, {
        message: '올바른 휴대폰 번호 형식이 아닙니다'
      }),
    verificationCode: z.string().min(6, { message: '인증번호는 6자리입니다.' }),
    smsId: z
      .string()
      .default('')
      .superRefine((data, ctx) => {
        if (!data) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: '문자인증을 해주세요',
            path: ['verificationCode']
          });
        }
      }),
    confirmVerificationCode: z.boolean().default(false),
    confirmCodeId: z.boolean().default(false)
  })
  .superRefine((data, ctx) => {
    if (!data.smsId && !data.confirmVerificationCode) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: '문자인증을 해주세요',
        path: ['verificationCode']
      });

      return z.NEVER;
    }

    if (!data.smsId && !data.confirmCodeId) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: '문자인증을 해주세요',
        path: ['verificationCode']
      });
    }
  });
export type FindMemberIdFormSchema = z.infer<typeof findMemberIdFormSchema>;

export const findMemberIdRequestSchema = {
  request: z.object({
    mobile: z
      .string()
      .min(10, { message: '전화번호를 입력해주세요' })
      .max(11, { message: '전화번호는 10~11자리입니다.' }),
    os: z.string().default(AUTH_SMS_OS_TYPE.WEB), // 임의로 넣어도 됨
    signature: z.string().default(AUTH_SMS_OS_TYPE.WEB), // 임의로 넣어도 됨
    isTest: z.boolean().default(false), // false로 해야 실제 문자 발송
    purpose: z.literal(AUTH_PURPOSE.FIND_ID)
  }),
  checkCode: z.object({
    smsId: z.string(),
    certifyCode: z.string(),
    purpose: z.literal(AUTH_PURPOSE.FIND_ID)
  }),
  //queryString으로 phoneNumber 전달
  findMemberIdResponseSchema: z.object({
    mberId: z.string()
  })
};

export type FindMemberIdVerificationPhoneNumberRequestSchema = z.infer<
  typeof findMemberIdRequestSchema.request
>;
export type FindMemberIdCheckCodeRequestSchema = z.infer<
  typeof findMemberIdRequestSchema.checkCode
>;
export type FindMemberIdResponseSchema = z.infer<
  typeof findMemberIdRequestSchema.findMemberIdResponseSchema
>;
