import {
  _InputBooleanSchema,
  _InputConsciousnessCodeIdSchema,
  _InputGenderCodeIdSchema,
  _InputSeverityCodeIdSchema,
  _InputTextSchema,
  _InputVitalSignSchema,
  _OutBooleanSchema,
  _OutConsciousnessCodeIdSchema,
  _OutGenderCodeIdSchema,
  _OutputTextSchema,
  _OutputVitalSignSchema,
  _OutReferrerDtSchema,
  _OutSeverityCodeIdSchema,
  stringWithNoneEmpty
} from '@/domain/patient/schema/patient-format-input-schema';
import { PatientVOSchema } from '@/domain/patient/schema/patientVO-schema';
import { splitReferrerDt } from '@/domain/patient/utils/format-patient-schema-util';
import { GlobalStateConfigType } from '@/global-state/types/global-comm';
import { formatDateHMS, formatDateYMD } from '@/utils/date-format';
import { z } from 'zod';
import { TransferRequestSchema } from './transfer-patient-fetch-schema';

/**
 * 전원요청 폼에서 사용되는 스키마
 */
export const HospitalListItemSchema = z.object({
  hospitalId: z.string(),
  hospitalName: z.string(),
  hospitalTypeCodeId: z.number()
});
const _InputHospitalListSchema = z.array(HospitalListItemSchema);
const _OutputHospitalListSchema = _InputHospitalListSchema;

const _InputConfirmHospitalSchema = z.object({
  hospitalId: z.string().optional(),
  hospitalName: z.string().optional()
});

const _OutConfirmHospitalSchema = z
  .object({
    hospitalId: z.string().optional(),
    hospitalName: z.string().optional()
  })
  .transform((val) => val.hospitalId);

const ResponsesHospitalListSchema = z
  .object({
    responseHospitalId: z.string(),
    responseHospitalName: z.string(),
    responseHospitalTypeCodeId: z.number(),
    responseHospitalTypeCodeName: z.string(),
    responseStatusCodeId: z.number().nullable(),
    responseStatusCodeName: z.string().nullable()
  })
  .strip();
const _InputResponsesHospitalListSchema = z.array(
  ResponsesHospitalListSchema.strip()
);

export const _ResolveTransferRequestPatientSchema = ({
  editable = false
}: {
  editable?: boolean;
}) => {
  return {
    _InputTransferRequestPatientSchema: z.object({
      // 수정폼에 사용되는 스키마
      transferPatientId: z.string().optional(),
      confirmHospitalId: _InputConfirmHospitalSchema.optional(),
      cancelStatus: z.boolean().default(false),
      responsesHospitalList: _InputResponsesHospitalListSchema.optional(),

      // 등록폼에 사용되는 스키마
      hospitalList: z.array(HospitalListItemSchema),
      patientInfo: z.object({
        referrerDt: z.string().nullable().transform(splitReferrerDt),
        patientId: z.string().nullish(),
        name: _InputTextSchema,
        age: _InputTextSchema,
        genderCodeId: _InputGenderCodeIdSchema,
        symptoms: _InputTextSchema,
        referralReason: _InputTextSchema,
        diagnosis: _InputTextSchema,
        departmentId: z.string().optional(),
        vitalSigns: _InputVitalSignSchema,
        severityCodeId: _InputSeverityCodeIdSchema,
        isolationNeeded: _InputBooleanSchema,
        isolationContact: _InputBooleanSchema,
        isolationDroplet: _InputBooleanSchema,
        isolationCre: _InputBooleanSchema,
        isolationEtc: _InputBooleanSchema,
        consciousnessCodeId: _InputConsciousnessCodeIdSchema,
        transferType: z.enum(['EMERGENCY', 'GENERAL']).nullable().optional()
      })
    }),
    _OutputTransferRequestPatientSchema: z.object({
      // 수정폼에 사용되는 스키마
      transferPatientId: z.string().optional(),
      confirmHospitalId: _OutConfirmHospitalSchema.optional(),
      cancelStatus: z.boolean().default(false),

      hospitalList: editable
        ? _OutputHospitalListSchema
        : _OutputHospitalListSchema
            .nonempty('병원을 1군데 선택해주세요.')
            .transform((hospitals) => {
              return (hospitals ?? []).map((h) => h.hospitalId);
            }),

      patientInfo: z.object({
        referrerDt: _OutReferrerDtSchema,
        patientId: z.string().nullish(),
        name: editable
          ? _OutputTextSchema
          : stringWithNoneEmpty('입력해주세요'),
        age: _OutputTextSchema,
        genderCodeId: _OutGenderCodeIdSchema,
        symptoms: _OutputTextSchema,
        referralReason: stringWithNoneEmpty('작성해주세요'),
        diagnosis: _OutputTextSchema,
        departmentId: z.string(),
        vitalSigns: _OutputVitalSignSchema,
        severityCodeId: _OutSeverityCodeIdSchema,
        isolationNeeded: _OutBooleanSchema,
        isolationContact: _OutBooleanSchema,
        isolationDroplet: _OutBooleanSchema,
        isolationCre: _OutBooleanSchema,
        isolationEtc: _OutBooleanSchema,
        consciousnessCodeId: _OutConsciousnessCodeIdSchema,
        transferType: z.enum(['EMERGENCY', 'GENERAL']).nullable().optional()
      })
    })
  };
};
const {
  _InputTransferRequestPatientSchema,
  _OutputTransferRequestPatientSchema
} = _ResolveTransferRequestPatientSchema({});
export type _InputTransferRequestPatientSchema = z.infer<
  typeof _InputTransferRequestPatientSchema
>;
export type _OutputTransferRequestPatientSchema = z.infer<
  typeof _OutputTransferRequestPatientSchema
>;

export const createTransferRequestPatientDefaultValues = (
  globalState: GlobalStateConfigType,
  transferType?: 'EMERGENCY' | 'GENERAL'
) => {
  const departmentOptions = globalState.get('department')?.data ?? [];
  const defaultDepartmentId = departmentOptions[0]?.departmentId;
  const referrerDt = `${formatDateYMD()} ${formatDateHMS()}`;
  const defaultValues = _ResolveTransferRequestPatientSchema(
    {}
  )._InputTransferRequestPatientSchema.parse({
    hospitalList: [],
    patientInfo: {
      referrerDt,
      departmentId: defaultDepartmentId,
      transferType: transferType ?? 'EMERGENCY'
    }
  });

  return defaultValues;
};
export const createTransferRequestMutatePatientDefaultValues = (
  values: TransferRequestSchema,
  transferType?: 'EMERGENCY' | 'GENERAL'
) => {
  const defaultValues = _ResolveTransferRequestPatientSchema({})
    ._InputTransferRequestPatientSchema.strip()
    .parse({
      confirmHospitalId: {
        hospitalId: values.patient.confirmedHospitalId ?? undefined,
        hospitalName: values.patient.confirmedHospitalName ?? undefined
      },
      cancelStatus: values.patient.requestStatusCodeName === '취소',
      responsesHospitalList: values.responses,
      transferPatientId: values.patient.transferPatientId,
      hospitalList: [],
      patientInfo: {
        ...values.patient,
        name: values.patient.patientName,
        age: values.patient.patientAge,
        genderCodeId: values.patient.patientGenderCodeId,
        transferType: transferType ?? 'EMERGENCY'
      }
    });

  return defaultValues;
};

export const formatTransferRequestPatientDefaultValues = (
  values?: PatientVOSchema,
  transferType?: 'EMERGENCY' | 'GENERAL'
) => {
  if (!values) return undefined;
  const referrerDt = `${formatDateYMD()} ${formatDateHMS()}`;
  const defaultValues = _ResolveTransferRequestPatientSchema(
    {}
  )._InputTransferRequestPatientSchema.parse({
    confirmHospitalId: {
      hospitalId: undefined,
      hospitalName: undefined
    },
    cancelStatus: values.transferRequestStatusCodeName === '취소',
    responsesHospitalList: [],
    hospitalList: [],
    transferPatientId: undefined,
    patientInfo: {
      ...values,
      referrerDt,
      name: values.name,
      age: values.age,
      genderCodeId: values.genderCodeId,
      transferType: transferType ?? 'EMERGENCY'
    }
  });
  return defaultValues;
};
