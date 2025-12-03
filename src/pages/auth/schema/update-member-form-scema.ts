import { z } from 'zod';

export const updateMemberFormSchema = z.object({
  memberName:  z.string().nonempty('이름을 입력해주세요'),
  mobile: z
  .string({ message: '전화번호를 입력해주세요' })
  .min(10, { message: '전화번호를 입력해주세요' })
  .max(11, { message: '전화번호는 10~11자리입니다.' })
  // '-' 제외한 번호만 입력
  .regex(/^01(?:0|1|[6-9])(?:\d{3}|\d{4})\d{4}$/, {
    message: '올바른 휴대폰 번호 형식이 아닙니다'
  }),
  memberEmail: z
  .string()
  .nonempty('이메일을 입력해주세요')
  .email({ message: '이메일 형식이 올바르지 않습니다' }),
  mainDeptId: z.string().nonempty('주 진료과를 선택해주세요'),
  subDeptIds: z
    .array(z.string().nonempty('부 진료과를 선택해주세요'))
    .min(1, '부 진료과를 선택해주세요')
})

export type UpdateMemberFormSchema = z.infer<typeof updateMemberFormSchema>;
