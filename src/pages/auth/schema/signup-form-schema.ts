import { z } from 'zod';

/**
 * @signup 회원가입
 * * * * * * * * * **
 */
// New schema for department validation
export const departmentSchema = z.object({
  mainDeptId: z
    .string({
      message: '주 진료과를 선택해주세요'
    })
    .nonempty('주 진료과를 선택해주세요'),
  subDeptIds: z
    .array(z.string().nonempty('부 진료과를 선택해주세요'), {
      message: '부 진료과를 선택해주세요'
    })
    .min(1, '부 진료과를 선택해주세요')
    .max(3, '최대 3개의 부 진료과를 선택할 수 있습니다')
});

export type DepartmentSchema = z.infer<typeof departmentSchema>;

export const signupRequestSchema = z
  .object({
    memberID: z
      .string({
        message: '아이디를 입력해주세요'
      })
      .nonempty('아이디를 입력해주세요')
      .min(6, { message: '아이디는 6자리 이상입니다' }),
    confirmMemberId: z.boolean(),
    memberEmail: z
      .string()
      .nonempty('이메일을 입력해주세요')
      .email({ message: '이메일 형식이 올바르지 않습니다' }),

    // 8자리 이상, 대문자, 소문자, 숫자, 특수문자 조합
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
    memberName: z.string().nonempty('이름을 입력해주세요'),
    mobile: z.string().nullable().default(null),
    hospitalId: z.string().nullable().default(null),
    prmdId: z.string().nullable().default(null),
    jobCode: z.string({
      message: '직종을 선택해주세요'
    }),
    mainDeptId: z.string().optional(),
    subDeptIds: z.array(z.string()).optional(),
  })
  .superRefine((data, ctx) => {
    if (data.password !== data.confirmPassword) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: '비밀번호가 일치하지 않습니다',
        path: ['confirmPassword']
      });
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: '비밀번호가 일치하지 않습니다',
        path: ['password']
      });
    }
    // if hospitalId is not null, then mainDeptId and subDeptIds must be valid
    if (data.hospitalId) {
      if (!data.mainDeptId || data.mainDeptId === '') {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: '주 진료과를 선택해주세요',
          path: ['mainDeptId']
        });
      }
      if (!data.subDeptIds || !Array.isArray(data.subDeptIds) || data.subDeptIds.length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: '부 진료과를 선택해주세요',
          path: ['subDeptIds']
        });
      }
    }
  });

export type SignUpRequestSchema = z.infer<typeof signupRequestSchema>;

export const signUpResponseSchema = z.coerce.boolean();

export type SignUpResponseSchema = z.infer<typeof signUpResponseSchema>;
