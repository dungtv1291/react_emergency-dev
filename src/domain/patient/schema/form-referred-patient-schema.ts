import {
  _InputPatientInfoSchema,
  _InputReferrerDt,
  _InputReferrerDtSchema,
  _InputReferrerPatientField,
  _InputReferrerPatientReferrerNameField,
  _OutputPatientInfoSchema,
  stringWithNoneEmpty,
  stringWithNullable
} from '@/domain/patient/schema/patient-format-input-schema';
import { PatientVOSchema } from '@/domain/patient/schema/patientVO-schema';
import {
  splitReferrerDt,
  transformToInputReferrerName,
  transformToInputText
} from '@/domain/patient/utils/format-patient-schema-util';

import { z } from 'zod';

enum VITALSIGNS {
  default = '------'
}

const patientId = z.string().nonempty();

export const referredPatientFormSchema = z.object({
  id: patientId,
  // 인적사항
  // 의뢰자
  referrerName: stringWithNoneEmpty(),
  //인적사항
  referrerDt: _InputReferrerDtSchema.transform(
    (obj) => `${obj.date} ${obj.time}`
  ),
  //환자정보 : 이름 , 나이 , 성별

  patientInfo: _OutputPatientInfoSchema,
  // 의뢰정보
  // 증상
  symptoms: stringWithNullable,

  //진단명
  diagnosis: stringWithNullable,
  //의뢰사유
  referralReason: stringWithNoneEmpty(),

  //현재 상태
  // 활력징후
  vitalSigns: stringWithNullable,
  consciousnessCodeNm: stringWithNullable,
  //진료과
  departmentName: stringWithNullable,
  severityCodeNm: stringWithNullable,
  isolationNeeded: z.boolean()
});
export type ReferredPatientFormSchema = Omit<
  z.infer<typeof referredPatientFormSchema>,
  | 'referrerDt'
  | 'referrerName'
  | 'vitalSigns'
  | 'diagnosis'
  | 'symptoms'
  | 'patientName'
  | 'patientAge'
  | 'referralReason'
  | 'consciousnessCodeNm'
  | 'departmentName'
  | 'severityCodeNm'
> & {
  referrerDt: _InputReferrerDt;
  vitalSigns: _InputReferrerPatientField;
  referrerName: _InputReferrerPatientReferrerNameField;
  diagnosis: _InputReferrerPatientField;
  symptoms: _InputReferrerPatientField;
  patientName: _InputReferrerPatientField;
  patientAge: _InputReferrerPatientField;
  referralReason: _InputReferrerPatientField;
  consciousnessCodeNm: _InputReferrerPatientField;
  departmentName: _InputReferrerPatientField;
  severityCodeNm: _InputReferrerPatientField;
};

export const transformToInputReferredPatientDefaultValues = (
  defaultValues: PatientVOSchema
) => {
  const patientInfo = {
    name: defaultValues.name,
    age: defaultValues.age,
    genderCodeNm: defaultValues.genderCodeNm
  };
  // 환자정보 : 이름 , 나이 , 성별
  const resolveInputPatientInfo = _InputPatientInfoSchema.parse(patientInfo);

  return {
    id: defaultValues.id ?? ('' as string),
    referrerDt: splitReferrerDt(defaultValues.referrerDt),
    referrerName: transformToInputReferrerName({
      referrerName: defaultValues.referrerName,
      referrerEtcName: defaultValues.referrerEtcName
    }),
    patientInfo: resolveInputPatientInfo,
    diagnosis: transformToInputText(defaultValues.diagnosis),
    referralReason: transformToInputText(defaultValues.referralReason),
    symptoms: transformToInputText(defaultValues.symptoms),
    vitalSigns: transformToFitInputVitalSignsInReferrerPatientField(
      defaultValues.vitalSigns
    ),
    departmentName: transformToInputText(defaultValues.departmentName),
    severityCodeNm: transformToInputText(defaultValues.severityCodeNm),
    consciousnessCodeNm: transformToInputText(
      defaultValues.consciousnessCodeNm
    ),
    isolationNeeded: defaultValues.isolationNeeded as boolean
  };
};

export const transformToFitInputVitalSignsInReferrerPatientField = (
  vitalSigns: string | null
) => {
  if (!vitalSigns || vitalSigns === VITALSIGNS.default)
    return ``;
  const vitalSignsParts = vitalSigns.split('-').slice(0, 6);

  const [
    sys = '',
    dia = '',
    heartRate = '',
    breathRate = '',
    oxygen = '',
    temperature = '',
    glucose = ''
  ] = vitalSignsParts;

  const bp = sys !== '' || dia !== '' ? `${sys}/${dia} mmHg` : '';
  const heart = heartRate !== '' ? `${heartRate} 회` : '';
  const breath = breathRate !== '' ? `${breathRate} bpm` : '';
  const oxy = oxygen !== '' ? `${oxygen} %` : '';
  const temp = temperature !== '' ? `${temperature} ℃` : '';
  const gluc = glucose !== '' ? `${glucose} mg/dL` : '';

  return [bp, heart, breath, oxy, temp, gluc].filter(Boolean).join('  ');
};
