import { patientVOSchema } from '@/domain/patient/schema/patientVO-schema';
import {
  bedSchema,
  bedZoneSchema,
  bedZoneStatusSchema,
  zoneSchema
} from '@/global-schema/station/station-bed-schema';
import { z } from 'zod';

export const bedListPatientSchema = z.object({
  ...bedSchema.shape,
  ...bedZoneStatusSchema.pick({ useAt: true }).shape,
  ...zoneSchema.omit({ groupName: true, groupType: true }).shape,
  ...bedZoneSchema.shape,
  ...zoneSchema.pick({ zoneFilter: true }).shape,
  patient: z.union([z.null(), patientVOSchema.extend({ id: z.string() })])
});

export type BedListPatientSchema = z.infer<typeof bedListPatientSchema>;

export const responseBedListPatientSchema = z.array(bedListPatientSchema);
export type ResponseBedListPatientSchema = z.infer<
  typeof responseBedListPatientSchema
>;

export type UseQueryReturnBedListPatientSchema = Map<
  string,
  BedListPatientSchema
>;

export const bedPAgeNonNaullIdPatientVOSchema = patientVOSchema.extend({
  id: z.string()
});

export type BedPageNonNullIdPatientVOSchema = z.infer<
  typeof bedPAgeNonNaullIdPatientVOSchema
>;

export const bedPageTableAssignedPatientSchema =
  bedListPatientSchema.shape.patient;

export const bedPageNonNullIdPatientVOArraySchema = z
  .array(
    z
      .object({
        patient: bedListPatientSchema.shape.patient // z.union([z.null(), patientVOSchema.extend({ id: z.string() })])
      })
      .strip() // bedId, zoneBedName 등 제거
      .transform((data) => data.patient) // patient만 추출
  )
  .transform((patients) => patients.filter((p) => p !== null)); //

export type BedPageNonNullIdPatientVOArraySchema = z.infer<
  typeof bedPageNonNullIdPatientVOArraySchema
>;
