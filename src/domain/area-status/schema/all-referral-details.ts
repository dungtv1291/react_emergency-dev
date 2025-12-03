import { z } from 'zod';

export const allReferralDetailsSchema = z.object({
  id: z.string(),
  classification: z.string(),
  hospitalName: z.string(),
  remainingBeds: z.number(),
  totalBeds: z.number(),
  numberOfPatients: z.number(),
});

export type AllReferralDetailsSchema = z.infer<typeof allReferralDetailsSchema>;

export const responseAllReferralDetailsSchema = z.array(allReferralDetailsSchema);
export type ResponseAllReferralDetailsSchema = z.infer<
  typeof responseAllReferralDetailsSchema
>;
