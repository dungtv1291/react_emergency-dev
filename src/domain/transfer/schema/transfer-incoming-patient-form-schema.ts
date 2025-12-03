import { transformToFitInputVitalSignsInReferrerPatientField } from '@/domain/patient/schema/form-referred-patient-schema';
import {
  _InputBooleanSchema,
  _InputCodeIdConvertSchema,
  _InputPatientInfoSchema,
  _InputTextSchema
} from '@/domain/patient/schema/patient-format-input-schema';
import { splitReferrerDt } from '@/domain/patient/utils/format-patient-schema-util';
import { z } from 'zod';
import { TransferIncomingSchema } from './transfer-patient-fetch-schema';

export const transferIncomingPatientFormSchema = z.object({
  id: z.string(),
  // 인적사항
  referrerDt: z.object({
    date: z.string(),
    time: z.string()
  }), // 날짜 시간
  patientInfo: _InputPatientInfoSchema, // 이름 나이, 성별
  requestHospitalName: z.string(), // 의뢰자
  // 의뢰정보
  symptoms: _InputTextSchema, // 증상
  diagnosis: _InputTextSchema, // 진단
  referralReason: _InputTextSchema, // 의뢰사유

  // 응답정보
  vitalSigns: _InputTextSchema, // 체온 심박 호흡 혈압
  responseHospitalName: z.string(), // 응답병원명
  consciousnessCodeName: _InputTextSchema, //의식상태
  severityCodeName: _InputTextSchema, // 중증도

  departmentName: _InputTextSchema,
  isolationNeeded: _InputBooleanSchema, // 격리여부
  isolationContact: _InputBooleanSchema,
  isolationDroplet: _InputBooleanSchema,
  isolationCre: _InputBooleanSchema,
  isolationEtc: _InputBooleanSchema,

  responseStatusCodeId: _InputCodeIdConvertSchema, //  수용/가능... null일 경우 undefind로
  linkedPatientId: z.string().nullable() // 이송환자의 patientId와 동일
});

export type TransferIncomingPatientFormSchema = z.infer<
  typeof transferIncomingPatientFormSchema
>;

export const transformToInputTransferIncomingPatientDefaultValues = (
  values: TransferIncomingSchema
) => {
  const { patient, response } = values;

  const defaultValues = transferIncomingPatientFormSchema.strip().parse({
    patientInfo: {
      name: patient.patientName,
      age: patient.patientAge,
      genderCodeNm: patient.patientGenderCodeName
    },

    ...response,
    ...patient,
    vitalSigns: transformToFitInputVitalSignsInReferrerPatientField(
      patient.vitalSigns
    ),
    linkedPatientId: response.linkedPatientId,
    referrerDt: {
      date: splitReferrerDt(patient.referrerDt).date,
      time: splitReferrerDt(patient.referrerDt).time
    },
    id: response.id // api요청의 transferManagerId 값임
  });

  return defaultValues;
};
