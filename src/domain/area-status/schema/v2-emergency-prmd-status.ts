import { z } from 'zod';

export const rejectInfoSchema = z.object({
  hospitalId: z.string(),
  hospitalName: z.string(),
  status: z.string(),
  historyTime: z.string()
});


export const emergencyPrmdStatusSchema = z.object({
  prmdId: z.string(),
  prmdNm: z.string(),
  positionLat: z.string(),
  positionLot: z.string(),
  statusPatient: z.string(),
  travelTime: z.number(),
  distance: z.number(),
  ktas: z.string(),
  phone: z.string().nullable(),
  rejectCount: z.number(),
  rejectInfo: z.array(rejectInfoSchema)
});

export type V2EmergencyPrmdStatusSchema = z.infer<typeof emergencyPrmdStatusSchema>;
