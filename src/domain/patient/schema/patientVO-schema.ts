import {
  attechmentSchema,
  basePatientSchema,
  ccSchema,
  consciousnessSchema,
  departmentSchema,
  editableSchema,
  locationSchema,
  memoSchema,
  noteSchema,
  patientInfoSchema,
  patientStatusSchema,
  referrerSchema,
  referSchema,
  revivalSchema,
  serveritySchema,
  transferPatientSchema,
  transferSchema,
  visitSchema
} from '@/global-schema/patient/patient-schema';
import {
  bedSchema,
  bedZoneSchema,
  zoneSchema
} from '@/global-schema/station/station-bed-schema';

import { z } from 'zod';

export const patientVOSchema = z.object({
  ...basePatientSchema.shape,
  ...patientInfoSchema.shape,
  ...departmentSchema.shape,
  ...referSchema.shape,
  ...locationSchema.shape,
  ...referrerSchema.shape,
  ...transferSchema.shape,
  ...patientStatusSchema.shape,
  ...serveritySchema.shape,
  ...revivalSchema.shape,
  ...ccSchema.shape,
  ...memoSchema.shape,
  ...attechmentSchema.shape,
  ...consciousnessSchema.shape,
  ...noteSchema.shape,
  ...visitSchema.shape,
  ...editableSchema.shape,

  // bed zone
  ...bedSchema.pick({ bedId: true, bedName: true }).shape,
  ...zoneSchema.pick({ zoneName: true }).shape,

  ...bedZoneSchema.shape,

  // 전원환자 field 추가
  ...transferPatientSchema.shape,
  firstResgisterId: z.string().nullable()
});
export type PatientVOSchema = z.infer<typeof patientVOSchema>;

export const responsePatientVOSchema = z.array(patientVOSchema);
export type ResponsePatientVOSchema = z.infer<typeof responsePatientVOSchema>;
export type UseQueryReturnPatientVOSchema = Map<string, PatientVOSchema>;
