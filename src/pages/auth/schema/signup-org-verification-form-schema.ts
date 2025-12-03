import { z } from 'zod';

export const ORG_TYPE = {
  HOSPITAL: {
    label: '병원',
    value: 'HOSPITAL'
  }, // 병원
  PRMD: {
    label: '구급대원',
    value: 'PRMD'
  }
} as const;

export const signupOrgVerificationFormSchema = z.object({
  type: z.enum([ORG_TYPE.HOSPITAL.value, ORG_TYPE.PRMD.value], {
    message: '조직 유형을 선택해주세요.'
  }),
  code: z
    .string({
      message: '조직 코드를 입력해주세요.'
    })
    .length(6, { message: '조직 코드는 6자리입니다.' }),
  departmentId: z.string().optional()
});

export type SignupOrgVerificationFormSchema = z.infer<
  typeof signupOrgVerificationFormSchema
>;

export const signupOrgVerificationSchema = {
  // 조직 코드 발송 요청 스키마
  requestOrgVerification: z.object({
    joinType: signupOrgVerificationFormSchema.shape.type,
    joinCode: signupOrgVerificationFormSchema.shape.code
  }),
  // 조직 코드 발송 응답 스키마 병원인 경우는 string값을 가지고 조회 해야함, 구급대원인경우는 다음 단계로
  responseOrgVerification: z.object({
    id: z.string(),
    name: z.string()
  })
};

export type SignupOrgVerificationRequestSchema = z.infer<
  typeof signupOrgVerificationSchema.requestOrgVerification
>;

export type SignupOrgVerificationResponseSchema = z.infer<
  typeof signupOrgVerificationSchema.responseOrgVerification
>;
