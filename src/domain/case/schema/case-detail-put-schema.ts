import { _OutputTextSchema } from '@/domain/patient/schema/patient-format-input-schema';
import { z } from 'zod';
import { CASE_MAIN_CASE_TYPE } from '../const/const-case-main';

export const caseDetailPutSchema = z.object({
  caseType: z.nativeEnum(CASE_MAIN_CASE_TYPE),
  transferReceiverId: z.string().nullable().default(null),
  patientUniqueNumber: z.string().nullable().default(null),
  transferDate: z.string().nullable().default(null),
  caseSubject: z.string(),
  caseContent: z.string(),
  caseOpinion: _OutputTextSchema,
  password: _OutputTextSchema,
  caseId: z.string()
});

export type CaseDetailPutSchema = z.infer<typeof caseDetailPutSchema>;
