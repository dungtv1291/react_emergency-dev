import { BedListPatientSchema } from '@/domain/bed/schema/bedList-schema';
import {
  _InputGenderCodeId,
  _InputGenderCodeIdSchema,
  _InputPatientBed,
  _InputPatientBedSchema,
  _InputText,
  _InputTextArray,
  _InputTextArraySchema,
  _InputTextSchema,
  _OutGenderCodeIdSchema,
  _OutputPatientBedSchema,
  _OutputTextArraySchema,
  _OutputTextSchema
} from '@/domain/patient/schema/patient-format-input-schema';
import { z } from 'zod';

const patientIdSchema = z
  .string()
  .nonempty({ message: '환자 ID는 필수입니다.' });
const stringWithNoneEmpty = (message?: string) =>
  z
    .string()
    .nonempty({ message: message || '빈 문자열은 허용되지 않습니다.' })
    .default('');
export const _ResolveSpecialNotesPatientSchema = z.object({
  id: patientIdSchema,
  name: _OutputTextSchema,
  age: _OutputTextSchema,
  genderCodeId: _OutGenderCodeIdSchema,
  diagnosis: _OutputTextSchema,
  transferNote: _OutputTextSchema,
  attachment: _OutputTextArraySchema,
  departmentId: stringWithNoneEmpty('진료과 ID는 필수입니다.').nullable(),
  specialNotes: _OutputTextSchema,
  bedId: _OutputPatientBedSchema,
  symptoms: _OutputTextSchema
});

export type SpecialNotesPatientSchema = Omit<
  z.infer<typeof _ResolveSpecialNotesPatientSchema>,
  | 'name'
  | 'age'
  | 'genderCodeId'
  | 'diagnosis'
  | 'transferNote'
  | 'attachment'
  | 'specialNotes'
  | 'bedId'
  | 'symptoms'
> & {
  name: _InputText;
  age: _InputText;
  genderCodeId: _InputGenderCodeId;
  diagnosis: _InputText;
  transferNote: _InputText;
  attachment: _InputTextArray;
  specialNotes: _InputText;
  bedId: _InputPatientBed;
  symptoms: _InputText;
};

const _InputSpecialNotesPatientSchema = z.object({
  id: patientIdSchema,
  name: _InputTextSchema,
  age: _InputTextSchema,
  genderCodeId: _InputGenderCodeIdSchema,
  diagnosis: _InputTextSchema,
  transferNote: _InputTextSchema,
  attachment: _InputTextArraySchema,
  departmentId: stringWithNoneEmpty('진료과 ID는 필수입니다.').nullable(),
  specialNotes: _InputTextSchema,
  bedId: _InputPatientBedSchema,
  symptoms: _InputTextSchema
});

export const createSpecialNotesPatientSchema = (
  defaultValues: BedListPatientSchema
) => {
  const bedId = {
    bedId: defaultValues.bedId,
    zoneName: defaultValues.zoneName,
    bedName: defaultValues.bedName
  };

  const validatedData = _InputSpecialNotesPatientSchema
    .strip()
    .parse({ ...defaultValues.patient, bedId });

  return validatedData;
};
