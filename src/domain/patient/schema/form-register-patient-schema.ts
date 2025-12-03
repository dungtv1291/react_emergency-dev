import {
  _InputConsciousnessCodeId,
  _InputGenderCodeId,
  _InputLocationCodeId,
  _InputMemoCodeId,
  _InputPatientBed,
  _InputReferCodeId,
  _InputReferrerDt,
  _InputReferrerPatientField,
  _InputSeverityCodeId,
  _InputVisitCodeId,
  _InputVitalSigns,
  _OutConsciousnessCodeIdSchema,
  _OutGenderCodeIdSchema,
  _OutLocationCodeIdSchema,
  _OutMemoCodeIdSchema,
  _OutputPatientBedSchema,
  _OutputTextSchema,
  _OutputVitalSignSchema,
  _OutReferCodeIdSchema,
  _OutReferrerCodeIdSchmea,
  _OutReferrerDtSchema,
  _OutSeverityCodeIdSchema,
  _OutVisitCodeIdSchema
} from '@/domain/patient/schema/patient-format-input-schema';
import { GlobalStateConfigType } from '@/global-state/types/global-comm';
import {
  formatDateHMSWithTimezone,
  formatDateYMDWithTimezone
} from '@/utils/date-format';

import { z } from 'zod';

const booleanWithDefault = z.boolean().default(false);
const stringWithNoneEmpty = (message: string) =>
  z.string().nonempty({ message: message }).default('');

export const _ResolveRegisterPatientSchema = z
  .object({
    referrerDt: _OutReferrerDtSchema,
    vitalSigns: _OutputVitalSignSchema,
    bedId: _OutputPatientBedSchema,

    // text
    name: _OutputTextSchema,
    age: _OutputTextSchema,
    registrationNumber: _OutputTextSchema,
    admissionConfirmer: _OutputTextSchema,
    symptoms: _OutputTextSchema,
    diagnosis: _OutputTextSchema,
    forwardingInfo: _OutputTextSchema,
    memo: _OutputTextSchema,

    // codeId
    genderCodeId: _OutGenderCodeIdSchema,
    visitCodeId: _OutVisitCodeIdSchema,
    referrerCodeId: _OutReferrerCodeIdSchmea,
    consciousnessCodeId: _OutConsciousnessCodeIdSchema,
    referCodeId: _OutReferCodeIdSchema,
    memoCodeId: _OutMemoCodeIdSchema,
    severityCodeId: _OutSeverityCodeIdSchema,
    locationCodeId: _OutLocationCodeIdSchema,

    // boolean
    isolationNeeded: booleanWithDefault,
    isolationContact: booleanWithDefault,
    isolationDroplet: booleanWithDefault,
    isolationCre: booleanWithDefault,
    isolationEtc: booleanWithDefault,
    revivalCpr: booleanWithDefault,
    revivalEcmo: booleanWithDefault,
    revivalEtc: booleanWithDefault,
    cprStartPnttm: z.string().nullable().default(null),
    cprEndPnttm: z.string().nullable().default(null),

    // string
    referrerName: z.string({ message: '입력해주세요' }).default(''),
    departmentId: stringWithNoneEmpty('진료과를 선택해주세요'),
    referralReason: stringWithNoneEmpty('의뢰사유를 입력해주세요.'),
    referrerId: z.string().default('')
  })
  .superRefine((values, ctx) => {
    if (values.referrerCodeId === 50 && values.referrerId.length === 0) {
      ctx.addIssue({
        code: 'custom',
        path: ['referrerId'],
        message: '선택해주세요'
      });
    }
    if (values.referrerCodeId !== 50 && values.referrerName.length === 0) {
      ctx.addIssue({
        code: 'custom',
        path: ['referrerName'],
        message: '작성해주세요.'
      });
    }
  });

export type ResolveCreatePatientShema = Omit<
  z.infer<typeof _ResolveRegisterPatientSchema>,
  | 'referrerDt'
  | 'vitalSigns'
  | 'genderCodeId'
  | 'visitCodeId'
  | 'visitCodeId'
  | 'consciousnessCodeId'
  | 'memoCodeId'
  | 'referCodeId'
  | 'severityCodeId'
  | 'locationCodeId'
  | 'bedId'
  | 'referrerCodeId'
> & {
  referrerDt: _InputReferrerDt;
  vitalSigns: _InputVitalSigns;
  genderCodeId: _InputGenderCodeId;
  visitCodeId: _InputVisitCodeId;
  consciousnessCodeId: _InputConsciousnessCodeId;
  memoCodeId: _InputMemoCodeId;
  referCodeId: _InputReferCodeId;
  severityCodeId: _InputSeverityCodeId;
  locationCodeId: _InputLocationCodeId;
  bedId: _InputPatientBed;
  referrerCodeId: _InputReferrerPatientField;
};

const vitalSigns = {
  sys: '',
  dia: '',
  heartRate: '',
  breathRate: '',
  oxygen: '',
  temperature: '',
  glucose: ''
};

const bedId = {
  bedId: null,
  zoneName: null,
  bedName: null
};

export const createPatientDefaultValues = (
  globalState: GlobalStateConfigType
) => {
  const referrerDt = {
    date: formatDateYMDWithTimezone(),
    time: formatDateHMSWithTimezone()
  };
  const referrerState = globalState.get('referrer')?.data ?? [];
  const referrerDefaultValues = referrerState[0];

  const departmentState = globalState.get('department')?.data ?? [];
  const departmentDefaultValues = departmentState[0];

  return {
    bedId,
    referrerDt,
    vitalSigns,

    // 의뢰자 코드 (응급실, 병원, 상황실, 119)
    referrerCodeId: referrerDefaultValues.id.toString(),
    departmentId: departmentDefaultValues.departmentId,

    referrerId: '',
    referrerName: '',
    referralReason: undefined,

    name: undefined,
    age: undefined,
    genderCodeId: undefined,
    visitCodeId: undefined,
    registrationNumber: undefined,
    admissionConfirmer: undefined,
    symptoms: undefined,
    diagnosis: undefined,
    forwardingInfo: undefined,
    consciousnessCodeId: undefined,
    memoCodeId: undefined,
    referCodeId: undefined,
    severityCodeId: undefined,
    locationCodeId: undefined,
    memo: undefined,

    isolationNeeded: false,
    isolationContact: false,
    isolationDroplet: false,
    isolationCre: false,
    isolationEtc: false,
    revivalCpr: false,
    revivalEcmo: false,
    revivalEtc: false,
    cprStartPnttm: null,
    cprEndPnttm: null
  };
};

export const createPatientSchema = z.object({
  referrerDt: z.string(),
  vitalSigns: z.string().nullable(),
  bedId: _OutputTextSchema,

  // text
  name: _OutputTextSchema,
  age: _OutputTextSchema,
  registrationNumber: _OutputTextSchema,
  admissionConfirmer: _OutputTextSchema,
  symptoms: _OutputTextSchema,
  diagnosis: _OutputTextSchema,
  forwardingInfo: _OutputTextSchema,
  memo: _OutputTextSchema,

  // codeId
  genderCodeId: _OutGenderCodeIdSchema,
  visitCodeId: _OutVisitCodeIdSchema,
  referrerCodeId: _OutReferrerCodeIdSchmea,
  consciousnessCodeId: _OutConsciousnessCodeIdSchema,
  referCodeId: _OutReferCodeIdSchema,
  memoCodeId: _OutMemoCodeIdSchema,
  severityCodeId: _OutSeverityCodeIdSchema,
  locationCodeId: _OutLocationCodeIdSchema,

  // boolean
  isolationNeeded: booleanWithDefault,
  isolationContact: booleanWithDefault,
  isolationDroplet: booleanWithDefault,
  isolationCre: booleanWithDefault,
  isolationEtc: booleanWithDefault,
  revivalCpr: booleanWithDefault,
  revivalEcmo: booleanWithDefault,
  revivalEtc: booleanWithDefault,

  // string
  referrerName: z.string({ message: '입력해주세요' }).default(''),
  departmentId: stringWithNoneEmpty('진료과를 선택해주세요'),
  referralReason: stringWithNoneEmpty('의뢰사유를 입력해주세요.'),
  referrerId: z.string().default('')
});

export type CreatePatientSchema = z.infer<typeof createPatientSchema>;

export const responseCreatePatientSchema = z.object({
  result: z.object({
    id: z.string()
  }),
  resultCode: z.number(),
  resultMessage: z.string()
});

export type ResponseCreatePatientSchema = z.infer<
  typeof responseCreatePatientSchema
>;
