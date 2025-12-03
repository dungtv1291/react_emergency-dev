// import { z } from 'zod';

// /**
//  * @signup 회원가입
//  * * * * * * * * * **
//  */

// export const signupRequestSchema = z
//     .object({
//         email: z.string().email('이메일을 입력해주세요').nonempty(),
//         password: z
//             .string({
//                 message: '비밀번호를 입력해주세요'
//             })
//             .min(6, {
//                 message: '비밀번호는 6자리 이상입니다'
//             }),
//         confirmPassword: z
//             .string({
//                 message: '비밀번호를 입력해주세요'
//             })
//             .min(6, { message: '비밀번호는 6자리 이상입니다' })
//             .nonempty(),
//         phone: z.string().min(10, '휴대폰 번호를 입력해주세요').max(11, '휴대폰 번호는 최대 11자리입니다'),
//         code: z.string().length(6, '인증번호는 6자리여야 합니다')
//     })
//     .superRefine(({ confirmPassword, password }, ctx) => {
//         if (password !== confirmPassword) {
//             ctx.addIssue({
//                 code: z.ZodIssueCode.custom,
//                 message: '비밀번호가 일치하지 않습니다',
//                 path: ['confirmPassword']
//             });

//             return z.NEVER; // want to stop refine or superRefine, Please fatal :true
//         }
//     });

// export type SignUpRequestSchema = z.infer<typeof signupRequestSchema>;

// export const signUpResponseSchema = z.object({
//     success: z.boolean(),
//     message: z.string(),
//     options: z.object({
//         emailRedirectTo: z.string().url().optional() // if you wanna redirect after signup
//         //data:z.object({...meta data}) // e.g. rol = 'admin' | 'supervisor' etc..
//     })
// });

// export type SignUpResponseSchema = z.infer<typeof signUpResponseSchema>;
