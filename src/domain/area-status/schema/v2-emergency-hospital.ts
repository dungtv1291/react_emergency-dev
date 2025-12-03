import { v2EmergencyHospitalNedisSchema, V2EmergencyHospitalNedisSchema } from './v2-emergency-hospital-nedis';
import { z } from 'zod';

export const v2EmergencyHospitalSchema = z.object({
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

export type V2EmergencyHospitalSchema = z.infer<typeof v2EmergencyHospitalSchema>;

export const responseV2EmergencyHospitalSchema = z.array(v2EmergencyHospitalSchema);
export type ResponseV2EmergencyHospitalSchema = z.infer<typeof responseV2EmergencyHospitalSchema>;

// Union type: hospital & hospitalNedis
export type V2EmergencyHospitalUnion = V2EmergencyHospitalSchema | V2EmergencyHospitalNedisSchema;
export const responseV2EmergencyHospitalUnionSchema = z.array(z.union([v2EmergencyHospitalSchema, v2EmergencyHospitalNedisSchema]));
export type ResponseV2EmergencyHospitalUnionSchema = z.infer<typeof responseV2EmergencyHospitalUnionSchema>;
