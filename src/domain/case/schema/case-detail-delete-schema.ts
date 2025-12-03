import { z } from 'zod';
import { CASE_MAIN_CASE_TYPE } from '../const/const-case-main';

export const caseDetailDeleteSchema = z.object({
  caseId: z.string(),
  caseType: z.nativeEnum(CASE_MAIN_CASE_TYPE)
});

export type CaseDetailDeleteSchema = z.infer<typeof caseDetailDeleteSchema>;
