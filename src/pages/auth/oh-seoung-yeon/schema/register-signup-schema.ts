// import { z } from 'zod';

// /**
//  * @signup 회원가입
//  * * * * * * * * * **
//  */



// export const signupRequestSchema = z
//   .object({
//     email: z.string().email('이메일을 입력해주세요').nonempty(),
//     password: z.string().min(6, { message: '비밀번호는 6자리 이상입니다' }),
//     confirmPassword: z.string().min(6, { message: '비밀번호는 6자리 이상입니다' }).nonempty(),
//     phone: z
//       .string()
//       .regex(/^010\d{8}$/, { message: "010으로 시작하는 11자리 번호를 입력해주세요." }),
//     code: z
//       .string()
//       .length(6, { message: "6자리 인증번호를 입력해주세요." })
//       .regex(/^\d+$/, { message: "숫자만 입력해주세요." }),
//   })
//   .superRefine(({ confirmPassword, password }, ctx) => {
//     if (password !== confirmPassword) {
//       ctx.addIssue({
//         code: z.ZodIssueCode.custom,
//         message: '비밀번호가 일치하지 않습니다',
//         path: ['confirmPassword']
//       });a
//       return z.NEVER;
//     }
//   });

// export type SignUpRequestSchema = z.infer<typeof signupRequestSchema>;

// export const signUpResponseSchema = z.object({
//   success: z.boolean(),
//   message: z.string(),
//   options: z.object({
//     emailRedirectTo: z.string().url().optional() // if you wanna redirect after signup
//     //data:z.object({...meta data}) // e.g. rol = 'admin' | 'supervisor' etc..
//   })
// });

// export type SignUpResponseSchema = z.infer<typeof signUpResponseSchema>;
