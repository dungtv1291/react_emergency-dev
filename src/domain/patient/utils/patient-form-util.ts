import {
  EditableMemoDefaultValues,
  EditableRevivalDefaultValues
} from '@/domain/patient/types/form-types';
import { patientInputFieldSchemas } from '../schema/patient-input-field-schema';
import { PatientVOSchema } from '../schema/patientVO-schema';
import {
  splitReferrerDt,
  transformToInputPatientInfo,
  transformToInputText
} from './format-patient-schema-util';

/**
 * 환자 데이터를 폼 기본값으로 변환하는 함수
 * @param patient PatientVOSchema 환자 데이터
 * @returns 폼에서 사용할 수 있는 기본값 객체
 */
export const createEditablePatientFormDefaultValues = (
  patient: PatientVOSchema
) => {
  // referrerName 처리 로직
  // referrerCodeId가 50이면 referrerName은 비워두고,
  // 그렇지 않으면 referrerEtcName 사용

  const referrerName =
    patient?.referrerCodeId === 50
      ? undefined
      : patient?.referrerName
        ? patient.referrerName
        : (patient?.referrerEtcName ?? undefined);

  const _InputEditablePatientSchema = patientInputFieldSchemas.patient
    .strip()
    .parse(patient);

  return {
    ..._InputEditablePatientSchema,
    referrerName,
    bedId: {
      bedId: patient.bedId,
      zoneName: patient.zoneName,
      bedName: patient.bedName
    }
  };
};

/**
 * 메모 편집 폼 기본값 생성 함수
 * @param patient PatientVOSchema 환자 데이터
 * @returns 메모 편집 폼 기본값
 */
export const createMemoFormDefaultValues = (
  values: EditableMemoDefaultValues
) => {
  const _InputMemoSchema = patientInputFieldSchemas.memo
    .passthrough()
    .parse(values);

  const patientInfo = {
    name: values.name,
    age: values.age,
    genderCodeNm: values.genderCodeNm
  };

  return {
    ..._InputMemoSchema,
    patientInfo: transformToInputPatientInfo(patientInfo),
    referrerDt: splitReferrerDt(values.referrerDt),
    zoneBedName: transformToInputText(values.zoneBedName)
  };
};

/**
 * 소생술 편집 폼 기본값 생성 함수
 * @param patient PatientVOSchema 환자 데이터
 * @returns 소생술 편집 폼 기본값
 */
export const createRevivalFormDefaultValues = (
  defaultValues: EditableRevivalDefaultValues
) => {
  const _InputRevivalSchema = patientInputFieldSchemas.revival
    .passthrough()
    .parse(defaultValues);
  const patientInfo = {
    name: defaultValues.name,
    age: defaultValues.age,
    genderCodeNm: defaultValues.genderCodeNm
  };
  return {
    ..._InputRevivalSchema,
    patientInfo: transformToInputPatientInfo(patientInfo),
    referrerDt: splitReferrerDt(defaultValues.referrerDt),
    zoneBedName: transformToInputText(defaultValues.zoneBedName)
  };
};

export type PatientEditableFieldSchema = ReturnType<
  typeof createEditablePatientFormDefaultValues
>;

export type PatientMemoFieldSchema = ReturnType<
  typeof createMemoFormDefaultValues
>;

export type PatientRevivalFieldSchema = ReturnType<
  typeof createRevivalFormDefaultValues
>;
