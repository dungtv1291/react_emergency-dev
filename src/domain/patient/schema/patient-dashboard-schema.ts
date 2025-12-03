import { z } from 'zod';

export const patientDashboardchema = z.object({
  acceptedCount: z.number(),
  requestedCount: z.number(),
  firstVisitCount: z.number(),
  transferCount: z.number(),
  erCount: z.number(),
  reservedCount: z.number()
});

export type PatientDashboardchema = z.infer<typeof patientDashboardchema>;
