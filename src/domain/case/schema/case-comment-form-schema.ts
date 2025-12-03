import { stringWithNoneEmpty } from '@/domain/patient/schema/patient-format-input-schema';
import { z } from 'zod';
import { CASE_MAIN_CASE_TYPE } from '../const/const-case-main';

export const caseCommentFormSchema = z.object({
  commentCn: stringWithNoneEmpty('댓글을 입력해주세요.'),
  caseType: z.nativeEnum(CASE_MAIN_CASE_TYPE),
  caseId: z.string()
});

export type CaseCommentFormSchema = z.infer<typeof caseCommentFormSchema>;
