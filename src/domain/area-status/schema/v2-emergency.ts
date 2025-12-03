import { z } from 'zod';

export const v2EmergencySchema = z.object({
  hospitalId: z.string(),
  hospitalNm: z.string(),
  congestion: z.string(),
  hospitalType: z.string(),
  totalBed: z.string(),
  occupyBed: z.string(),
  reserveBed: z.string(),
  emptyBed: z.string(),
  acceptPatient: z.string(),
  distance: z.string(),
  hospitalLat: z.string(),
  hospitalLot: z.string(),
  cpr: z.string(),
  hospitalTel: z.string(),
});

export type V2EmergencySchema = z.infer<typeof v2EmergencySchema>;

export const responseV2EmergencySchema = v2EmergencySchema;
export type ResponseV2EmergencySchema = z.infer<typeof responseV2EmergencySchema>;
