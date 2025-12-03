import { z } from 'zod';

export const signupAgreementFormSchema = z.object({
  agreeToPrivacy: z.literal(true, {
    errorMap: () => ({ message: '개인정보 수집 및 이용에 동의해야 합니다' })
  }),
  agreeToTerms: z.literal(true, {
    errorMap: () => ({ message: '이용약관에 동의해야 합니다' })
  })
});

export type SignupAgreementFormSchema = z.infer<
  typeof signupAgreementFormSchema
>;
