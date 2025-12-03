import { z } from 'zod';
export const patientInputFieldIdList = [
  'CREATED',
  'DELETED',
  'REFERRER',
  'NAME',
  'AGE',
  'GENDER_CODE_ID',
  'REGISTRATION_NUMBER',
  'VISIT_CODE_ID',
  'ADMISSION_CONFIRMER',
  'SYMPTOMS',
  'REFERRAL_REASON',
  'DIAGNOSIS',
  'VITAL_SIGNS',
  'SEVERITY_CODE_ID',
  'CONSCIOUSNESS_CODE_ID',
  'REFERENCE_INFO',
  'FORWARDING_INFO',
  'BED_ID',
  'ISOLATION_NEEDED',
  'EXPECTED_ARRIVAL',
  'REVIVAL',
  'MEMO',
  'SPECIAL_NOTES',
  'CC',
  'DEPARTMENT_ABBR',
  'TRANSFER_NOTE',
  'DEPARTMENT_ID',
  'REFER_CODE_ID',
  'LOCATION_CODE_ID',
  'ATTACHMENT',
  'TRANSFER_REQUEST',
  'TRANSFER_RESPONSE'
] as const;

export const patientInputFieldIdEnum = z.enum(patientInputFieldIdList);
export const realtimePatientFieldStatusSchema = z.object({
  patient_id: z.string(),
  input_field_id: patientInputFieldIdEnum,
  status: z.string(),
  updater_id: z.string().nullable(),
  updated_at: z.string().nullable(),
  hospital_id: z.string().nullable(),
  updater_name: z.string().nullable()
});

export const responseRealtimePatientFieldStatusSchema = z.array(
  realtimePatientFieldStatusSchema
);
export type RealtimePatientFieldStatusSchema = z.infer<
  typeof realtimePatientFieldStatusSchema
>;

export type ResponseRealtimePatientFieldStatusSchema = z.infer<
  typeof responseRealtimePatientFieldStatusSchema
>;
// somewhere shared, e.g., global-schema/constants.ts or inline for now
