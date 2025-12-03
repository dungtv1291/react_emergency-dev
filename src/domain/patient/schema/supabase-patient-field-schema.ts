import { z } from 'zod';

export enum STATUS {
  EDIT = 'EDIT',
  DONE = 'DONE'
}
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
  'TRANSFER_NOTE',
  'ATTACHMENT',
  'DEPARTMENT_ABBR',
  'TRANSFER_REQUEST',
  'TRANSFER_RESPONSE'
] as const;
export const patientInputFieldIdEnum = z.enum(patientInputFieldIdList);
const patientId = z
  .string()
  .nonempty({ message: '환자 아이디가 없습니다.' })
  .nullable();
export const updateSupabasePatientFieldStatusSchema = z.object({
  patientId: patientId,
  inputFieldId: patientInputFieldIdEnum,
  hospitalId: z.string().nonempty(),
  updater_id: z.string().nonempty().optional(),
  status: z.literal(STATUS.EDIT).or(z.literal(STATUS.DONE)),
  updater_name: z.string().nullable()
});

export type UpdateSupabasePatientFieldStatusSchema = z.infer<
  typeof updateSupabasePatientFieldStatusSchema
>;
