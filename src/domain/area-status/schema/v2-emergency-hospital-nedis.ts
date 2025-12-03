import { z } from 'zod';

export const v2EmergencyHospitalNedisSchema = z.object({
  hospitalId: z.string(),
  hospitalNm: z.string(),
  hospitalTel: z.string(),
  totalBed: z.string(),
  emptyBed: z.string(),
});

export type V2EmergencyHospitalNedisSchema = z.infer<typeof v2EmergencyHospitalNedisSchema>;

export const responseV2EmergencyHospitalNedisSchema = z.array(v2EmergencyHospitalNedisSchema);
export type ResponseV2EmergencyHospitalNedisSchema = z.infer<typeof responseV2EmergencyHospitalNedisSchema>; 