import { z } from 'zod';

/**
 * @login Request
 * * * * * * * * * **
 */
export const signInRequestSchema = z.object({
  email: z.string(), //.email('이메일을 입력해주세요'),
  password: z.string({
    message: '비밀번호를 입력해주세요'
  }),
  forceLogin: z.boolean().optional()
  //.min(6, {
  //   message: '비밀번호는 6자리 이상입니다'
  // })
});

export type SignInRequestSchema = z.infer<typeof signInRequestSchema>;

const responseAlreadyLoggedInSchema = z.object({
  alreadyLoggedIn: z.boolean().nullable().optional(),
  resultMessage: z.string().nullable().optional(),
})

const userInfoSchema = z.object({
  authorCode: z.string(),
  departmentId: z.string().nullable(),
  email: z.string().nullable(),
  hospitalId: z.string().nullable(),
  id: z.string(),
  mberSttus: z.string().nullable(),
  mobile: z.string(),
  name: z.string(),
  password: z.string().nullable(),
  prmdId: z.string().nullable(),
  refreshToken: z.string().nullable(),
  sexdstnCode: z.string().nullable(),
  subDepartments: z.unknown(), //@todo update subDepartments schema
  uniqId: z.string(),
});
export type UserInfoSchema = z.infer<typeof userInfoSchema>;
/**
 * @login Response
 * * * * * * * * * **
 */
export const signInResponseSchema = z.object({
  resultCode: z.literal('200'),
  jToken: z.string(),
  refreshToken: z.string(),
  userInfo: userInfoSchema,
  ...responseAlreadyLoggedInSchema.shape
});

export type SignInResponseSchema = z.infer<typeof signInResponseSchema>;
