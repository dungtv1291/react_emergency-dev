import { z } from 'zod';
import { CASE_MAIN_CASE_TYPE } from '../const/const-case-main';

export const caseMainSchema = z.object({
  caseType: z.nativeEnum(CASE_MAIN_CASE_TYPE),
  caseId: z.string(),
  writerId: z.string(),
  writerName: z.string(),
  writerGroupName: z.string().nullable(),
  transferReceiverId: z.string().nullable(),
  transferReceiverName: z.string().nullable(),
  patientUniqueNumber: z.string().nullable(),
  transferDate: z.string().nullable(),
  caseSubject: z.string().nullable(),
  firstRegisterDateTime: z.string(),
  lastUpdateDateTime: z.string(),
  commentCount: z.number(),
  locked: z.boolean(),
  readable: z.boolean(),
  editable: z.boolean(),
  deletable: z.boolean()
});

export type CaseMainSchema = z.infer<typeof caseMainSchema>;

export const caseMainSchemaList = z.array(caseMainSchema);
export type CaseMainSchemaList = z.infer<typeof caseMainSchemaList>;
