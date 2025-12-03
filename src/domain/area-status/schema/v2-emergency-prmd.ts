import { z } from 'zod';

export const emergencyPrmdSchema = z.object({
  prmdId: z.string(),
  prmdNm: z.string(),
  positionLat: z.string().nullable(),
  positionLot: z.string().nullable(),
  statusPatient: z.enum(['ACTIVE', 'INACTIVE']),
  travelTime: z.number().nullable(),
  ktas: z.string().nullable(),
  phone: z.string().nullable()
});

export type V2EmergencyPrmdSchema = z.infer<typeof emergencyPrmdSchema>;

export const responseV2EmergencyPrmdSchema = z.array(emergencyPrmdSchema);
export type ResponseV2EmergencyPrmdSchema = z.infer<
  typeof responseV2EmergencyPrmdSchema
>;
