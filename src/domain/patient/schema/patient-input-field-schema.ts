import { z } from 'zod';
import { splitReferrerDt } from '../utils/format-patient-schema-util';
import {
  _InputBooleanSchema,
  _InputCodeIdConvertSchema,
  _InputConsciousnessCodeIdSchema,
  _InputGenderCodeIdSchema,
  _InputLocationCodeIdSchema,
  _InputMemoCodeIdSchema,
  _InputPatientInfoSchema,
  _InputReferCodeIdSchema,
  _InputReferrerCodeIdSchema,
  _InputReferrerDtSchema,
  _InputSeverityCodeIdSchema,
  _InputTextArraySchema,
  _InputTextSchema,
  _InputVisitCodeIdSchema,
  _InputVitalSignSchema,
  _OutBooleanSchema,
  _OutCodeIdConvertSchema,
  _OutConsciousnessCodeIdSchema,
  _OutGenderCodeIdSchema,
  _OutLocationCodeIdSchema,
  _OutMemoCodeIdSchema,
  _OutputTextArraySchema,
  _OutputTextSchema,
  _OutputVitalSignSchema,
  _OutReferCodeIdSchema,
  _OutReferrerCodeIdSchmea,
  _OutReferrerDtSchema,
  _OutSeverityCodeIdSchema,
  _OutVisitCodeIdSchema,
  stringWithNoneEmpty,
  stringWithNullable
} from './patient-format-input-schema';
// 공통 타입 정의
export enum REPLACE_EMPTY {
  REPLACE_VALUE = 'N/A',
  REPLACE_LABEL = '\u00A0'
}

// 환자 ID 스키마
const patientIdSchema = z
  .string()
  .nonempty({ message: '환자 아이디가 없습니다.' });

// 공통 필드 스키마 생성 헬퍼
const stringWithDefault = (defaultValue: string = '') =>
  z.string().default(defaultValue);
const nullableString = (defaultValue: string = '') =>
  z.string().nullable().default(defaultValue);

// 환자 입력 필드 스키마 정의
export const patientInputFieldSchemas = {
  editableMemo: z.object({
    id: patientIdSchema,
    referrerDt: _InputReferrerDtSchema,
    patientInfo: _InputPatientInfoSchema,
    memoCodeId: _InputMemoCodeIdSchema,
    memo: _InputTextSchema,
    bedName: _InputTextSchema,
    zoneBedName: _InputTextSchema
  }),
  editableRevival: z.object({
    id: patientIdSchema,
    referrerDt: _InputReferrerDtSchema,
    patientInfo: _InputPatientInfoSchema,
    revivalEcmo: _InputBooleanSchema,
    revivalEtc: _InputBooleanSchema,
    revivalCpr: _InputBooleanSchema,
    cprStartPnttm: _InputTextSchema,
    cprEndPnttm: _InputTextSchema,
    zoneBedName: _InputTextSchema
  }),
  specialNotes: z.object({
    id: patientIdSchema,
    specialNotes: _InputTextSchema,
    cc: _InputTextSchema,
    departmentAbbr: _InputTextSchema,
    transferNote: _InputTextSchema,
    attachment: _InputTextArraySchema,
    symptoms: _OutputTextSchema,
    diagnosis: _InputTextSchema
  }),

  severityCode: z.object({
    id: patientIdSchema,
    severityCodeId: _InputSeverityCodeIdSchema
  }),

  revival: z.object({
    id: patientIdSchema,
    revivalEcmo: _InputBooleanSchema,
    revivalEtc: _InputBooleanSchema,
    revivalCpr: _InputBooleanSchema,
    cprStartPnttm: _InputTextSchema,
    cprEndPnttm: _InputTextSchema
  }),

  referCode: z.object({
    id: patientIdSchema,
    referCodeId: _InputReferCodeIdSchema // -1일 때 전원요청 -2일 때 전원확정
  }),

  memo: z.object({
    id: patientIdSchema,
    memoCodeId: _InputMemoCodeIdSchema,
    memo: _InputTextSchema
  }),

  locationCode: z.object({
    id: patientIdSchema,
    locationCodeId: _InputLocationCodeIdSchema
  }),

  location: z.object({
    id: patientIdSchema,
    location: stringWithDefault()
  }),

  department: z.object({
    id: patientIdSchema,
    departmentId: stringWithNullable
  }),

  patient: z.object({
    id: patientIdSchema,
    active: _InputBooleanSchema,
    referrerDt: z.string().nullable().transform(splitReferrerDt),
    name: _InputTextSchema,
    age: _InputTextSchema,
    genderCodeId: _InputGenderCodeIdSchema,
    visitCodeId: _InputVisitCodeIdSchema,
    registrationNumber: _InputTextSchema,
    admissionConfirmer: _InputTextSchema,
    departmentId: _InputTextSchema,
    symptoms: _InputTextSchema,
    diagnosis: _InputTextSchema,
    referralReason: _InputTextSchema,
    forwardingInfo: _InputTextSchema,
    vitalSigns: _InputVitalSignSchema,
    consciousnessCodeId: _InputConsciousnessCodeIdSchema,
    memoCodeId: _InputMemoCodeIdSchema,
    memo: _InputTextSchema,
    referCodeId: _InputReferCodeIdSchema,
    severityCodeId: _InputSeverityCodeIdSchema,
    locationCodeId: _InputLocationCodeIdSchema,
    bedId: _InputTextSchema,
    isolationNeeded: _InputBooleanSchema,
    isolationContact: _InputBooleanSchema,
    isolationDroplet: _InputBooleanSchema,
    isolationCre: _InputBooleanSchema,
    isolationEtc: _InputBooleanSchema,
    revivalCpr: _InputBooleanSchema,
    revivalEcmo: _InputBooleanSchema,
    revivalEtc: _InputBooleanSchema,
    cprStartPnttm: _InputTextSchema,
    cprEndPnttm: _InputTextSchema,
    referrerCodeId: _InputReferrerCodeIdSchema,
    referrerId: _InputTextSchema,
    referrerName: _InputTextSchema,
    hospitalId: _InputTextSchema,
    referenceInfo: _InputTextSchema,
    transferResponseStatusCodeId: _InputSeverityCodeIdSchema,
    transferRequestStatusCodeId: _InputCodeIdConvertSchema,
    transferRequestId: _InputTextSchema,
    transferConfirmHospitalId: _InputCodeIdConvertSchema,
    transferConfirmHospitalName: _InputTextSchema
  }),

  active: z.object({
    id: patientIdSchema,
    active: _InputBooleanSchema
  }),

  bed: z.object({
    id: patientIdSchema,
    bedId: z.string().nullable()
  }),

  // 추가해야할 것들
  consciousnessCode: z.object({
    id: patientIdSchema,
    consciousnessCodeId: _InputConsciousnessCodeIdSchema
  }),
  isolationNeeded: z.object({
    id: patientIdSchema,
    isolationContact: _InputBooleanSchema,
    isolationDroplet: _InputBooleanSchema,
    isolationCre: _InputBooleanSchema,
    isolationEtc: _InputBooleanSchema,
    isolationNeeded: _InputBooleanSchema
  }),
  genderCode: z.object({
    id: patientIdSchema,
    genderCodeId: _InputGenderCodeIdSchema
  }),
  vitalSigns: z.object({
    id: patientIdSchema,
    vitalSigns: _InputVitalSignSchema
  }),
  symptoms: z.object({
    id: patientIdSchema,
    symptoms: _InputTextSchema
  }),
  diagnosis: z.object({
    id: patientIdSchema,
    diagnosis: _InputTextSchema
  }),
  referralReason: z.object({
    id: patientIdSchema,
    referralReason: _InputTextSchema
  }),
  forwardingInfo: z.object({
    id: patientIdSchema,
    forwardingInfo: _InputTextSchema
  }),
  name: z.object({
    id: patientIdSchema,
    name: _InputTextSchema
  }),
  age: z.object({
    id: patientIdSchema,
    age: _InputTextSchema
  }),
  registrationNumber: z.object({
    id: patientIdSchema,
    registrationNumber: _InputTextSchema
  }),
  visitCode: z.object({
    id: patientIdSchema,
    visitCodeId: _InputVisitCodeIdSchema
  }),
  admissionConfirmer: z.object({
    id: patientIdSchema,
    admissionConfirmer: _InputTextSchema
  }),
  referrer: z.object({
    id: patientIdSchema,
    referrerCodeId: _InputReferrerCodeIdSchema,
    referrerId: nullableString(),
    referrerName: nullableString(),
    referrerEtcName: nullableString()
  }),
  transferNote: z.object({
    id: patientIdSchema,
    transferNote: _InputTextSchema
  }),
  attachment: z.object({
    id: patientIdSchema,
    attachment: _InputTextArraySchema
  }),
  departmentAbbr: z.object({
    id: patientIdSchema,
    departmentAbbr: _InputTextSchema
  }),
  exit: patientIdSchema,
  transferRequest: z.object({
    id: patientIdSchema,
    transferRequestStatusCodeId: _InputCodeIdConvertSchema
  }),
  transferResponse: z.object({
    id: patientIdSchema,
    transferResponseStatusCodeId: _InputCodeIdConvertSchema
  })
};

export const patientOutputFieldSchemas = {
  specialNotes: z.object({
    id: patientIdSchema,
    specialNotes: _OutputTextSchema
  }),
  severityCode: z.object({
    id: patientIdSchema,
    severityCodeId: _OutSeverityCodeIdSchema
  }),
  revival: patientInputFieldSchemas.revival,
  referCode: z.object({
    id: patientIdSchema,
    referCodeId: _OutReferCodeIdSchema
  }),
  memo: z.object({
    id: patientIdSchema,
    memoCodeId: _OutMemoCodeIdSchema,
    memo: _OutputTextSchema
  }),
  locationCode: z.object({
    id: patientIdSchema,
    locationCodeId: _OutLocationCodeIdSchema
  }),
  location: patientInputFieldSchemas.location,
  department: patientInputFieldSchemas.department,
  patient: z.object({
    id: patientIdSchema,
    active: _OutBooleanSchema,
    referrerDt: _OutReferrerDtSchema,
    name: _OutputTextSchema,
    age: _OutputTextSchema,
    genderCodeId: _OutGenderCodeIdSchema,
    visitCodeId: _OutVisitCodeIdSchema,
    registrationNumber: _OutputTextSchema,
    admissionConfirmer: _OutputTextSchema,
    departmentId: _InputTextSchema,
    symptoms: _OutputTextSchema,
    diagnosis: _OutputTextSchema,
    forwardingInfo: _OutputTextSchema,
    vitalSigns: _OutputVitalSignSchema,
    consciousnessCodeId: _OutConsciousnessCodeIdSchema,
    memoCodeId: _OutMemoCodeIdSchema,
    memo: _OutputTextSchema,
    referCodeId: _OutReferCodeIdSchema,
    severityCodeId: _OutSeverityCodeIdSchema,
    locationCodeId: _OutLocationCodeIdSchema,
    bedId: _OutputTextSchema,
    isolationNeeded: _OutBooleanSchema,
    isolationContact: _OutBooleanSchema,
    isolationDroplet: _OutBooleanSchema,
    isolationCre: _OutBooleanSchema,
    isolationEtc: _OutBooleanSchema,
    revivalCpr: _OutBooleanSchema,
    revivalEcmo: _OutBooleanSchema,
    revivalEtc: _OutBooleanSchema,
    cprStartPnttm: _OutputTextSchema,
    cprEndPnttm: _OutputTextSchema,
    referrerCodeId: _OutReferrerCodeIdSchmea, // 필요 시 별도 정의 가능
    referrerId: _OutputTextSchema,
    referralReason: stringWithNoneEmpty(
      '데이터가 저장되지 못하였습니다. 의뢰사유 입력은 필수 입니다.'
    ),
    referrerName: _OutputTextSchema,
    hospitalId: _OutputTextSchema,
    referenceInfo: _OutputTextSchema,
    transferRequestStatusCodeId: _OutCodeIdConvertSchema,
    transferResponseStatusCodeId: _OutCodeIdConvertSchema,
    transferRequestId: _OutputTextSchema,
    transferConfirmHospitalId: _OutCodeIdConvertSchema,
    transferConfirmHospitalName: _OutputTextSchema
  }),
  bed: patientInputFieldSchemas.bed,
  active: z.object({
    id: patientIdSchema,
    active: z.boolean()
  }),
  // 추가
  isolationNeeded: z.object({
    id: patientIdSchema,
    isolationContact: z.boolean(),
    isolationDroplet: z.boolean(),
    isolationCre: z.boolean(),
    isolationEtc: z.boolean(),
    isolationNeeded: z.boolean()
  }),
  consciousnessCode: z.object({
    id: patientIdSchema,
    consciousnessCodeId: _OutConsciousnessCodeIdSchema
  }),
  genderCode: z.object({
    id: patientIdSchema,
    genderCodeId: _OutGenderCodeIdSchema
  }),
  vitalSigns: z.object({
    id: patientIdSchema,
    vitalSigns: _OutputVitalSignSchema
  }),
  symptoms: z.object({
    id: patientIdSchema,
    symptoms: _OutputTextSchema
  }),
  diagnosis: z.object({
    id: patientIdSchema,
    diagnosis: _OutputTextSchema
  }),
  referralReason: z.object({
    id: patientIdSchema,
    referralReason: _OutputTextSchema
  }),
  forwardingInfo: z.object({
    id: patientIdSchema,
    forwardingInfo: _OutputTextSchema
  }),
  name: z.object({
    id: patientIdSchema,
    name: _OutputTextSchema
  }),
  age: z.object({
    id: patientIdSchema,
    age: _OutputTextSchema
  }),
  registrationNumber: z.object({
    id: patientIdSchema,
    registrationNumber: _OutputTextSchema
  }),
  visitCode: z.object({
    id: patientIdSchema,
    visitCodeId: _OutVisitCodeIdSchema
  }),
  admissionConfirmer: z.object({
    id: patientIdSchema,
    admissionConfirmer: _OutputTextSchema
  }),
  referrer: z.object({
    id: patientIdSchema,
    referrerCodeId: _OutReferrerCodeIdSchmea, // bedPage에서 앞단에서 그냥 환자 추가했을 때 -1값으로 받아옴
    referrerId: nullableString(),
    referrerName: nullableString()
  }),
  transferNote: z.object({
    id: patientIdSchema,
    transferNote: _OutputTextSchema
  }),
  attachment: z.object({
    id: patientIdSchema,
    attachment: _OutputTextArraySchema
  }),
  departmentAbbr: z.object({
    id: patientIdSchema,
    departmentAbbr: _OutputTextSchema
  }),
  exit: patientIdSchema,
  transferRequest: z.object({
    id: patientIdSchema,
    transferRequestId: _OutputTextSchema
  }),
  transferResponse: z.object({
    id: patientIdSchema,
    transferResponseId: _OutputTextSchema
  })
};

// 타입 정의
export type PatientInputFieldSchema = {
  [K in keyof typeof patientInputFieldSchemas]: z.infer<
    (typeof patientInputFieldSchemas)[K]
  >;
};

export type PatientOutputFieldSchema = {
  [K in keyof typeof patientOutputFieldSchemas]: z.infer<
    (typeof patientOutputFieldSchemas)[K]
  >;
};
