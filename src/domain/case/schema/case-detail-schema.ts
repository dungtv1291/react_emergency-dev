import { z } from 'zod';
import { CASE_MAIN_CASE_TYPE } from '../const/const-case-main';

export const caseDetailSchema = z.object({
  caseType: z.nativeEnum(CASE_MAIN_CASE_TYPE),
  caseId: z.string(),
  writerId: z.string(),
  writerName: z.string(),
  writerGroupName: z.string().nullable().default(null),
  transferReceiverId: z.string().nullable().default(null),
  transferReceiverName: z.string().nullable().default(null),
  patientUniqueNumber: z.string().nullable().default(null),
  transferDate: z.string().nullable().default(null),
  caseSubject: z.string(),
  caseContent: z.string(),
  caseOpinion: z.string().nullable().default(null),
  firstRegisterDateTime: z.string().nullable().default(null),
  lastUpdateDateTime: z.string().nullable().default(null),
  commentCount: z.number().nullable().default(null),
  locked: z.boolean(),
  readable: z.boolean(),
  editable: z.boolean(),
  deletable: z.boolean(),
  commentable: z.boolean() // 답글 달기 조건부에 사용될 컬럼
});

export type CaseDetailSchema = z.infer<typeof caseDetailSchema>;
