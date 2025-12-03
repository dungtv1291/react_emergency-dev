import { z } from 'zod';
import { CASE_MAIN_CASE_TYPE } from '../const/const-case-main';

export const caseCommentSchema = z.object({
  commentId: z.number(),
  caseType: z.nativeEnum(CASE_MAIN_CASE_TYPE),
  caseId: z.string(),
  writerId: z.string(),
  writerName: z.string(),
  commentCn: z.string(),
  useAt: z.boolean(),
  firstRegisterDateTime: z.string(),
  writerGroup: z.string(),
  writerGroupName: z.string(),
  writerGroupNameType: z.string(),
  deletable: z.boolean(),
  editable: z.boolean()
});

export type CaseCommentSchema = z.infer<typeof caseCommentSchema>;

export const caseCommentListSchema = z.array(caseCommentSchema);
