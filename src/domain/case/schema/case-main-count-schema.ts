import { z } from 'zod';

export const caseMainCountSchema = z.number();
export type CaseMainCountSchema = z.infer<typeof caseMainCountSchema>;
