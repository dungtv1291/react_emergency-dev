import { z } from 'zod';

export const signupDepartmentSelectionFormSchema = z.object({
  departmentId: z.string().min(1, '부서를 선택해주세요.')
});

export type SignupDepartmentSelectionFormSchema = z.infer<
  typeof signupDepartmentSelectionFormSchema
>;
