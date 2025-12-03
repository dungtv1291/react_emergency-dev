import { z } from 'zod';

export const transferPatientLog = z.object({
  changeDate: z.string(),
  changeType: z.string(),
  changer: z.string(),
  changeValue: z.string().nullable(),
  clazzName: z.string(),
  patientId: z.string()
});

export const responseTransferPatientLog = z.array(transferPatientLog);

export type TransferPatientLog = z.infer<typeof transferPatientLog>;
export type ResponseTransferPatientLog = z.infer<
  typeof responseTransferPatientLog
>;
