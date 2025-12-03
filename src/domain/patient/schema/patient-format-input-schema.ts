import { z } from 'zod';
import {
  transformInputVitalSigns,
  transformOutputVitalSigns,
  transformToInputBoolean,
  transformToInputCodeId,
  transformToInputNumber,
  transformToInputPatientInfo,
  transformToInputText,
  transformToOutputBoolean,
  transformToOutputNumber,
  transformToOutputPatientInfo,
  transformToOutputReferrerDt,
  transformToOutputText,
  transformToSubmitCodeId
} from '../utils/format-patient-schema-util';

export const _InputReferrerDtSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, {
    message: '날짜는 "YYYY-MM-DD" 형식이어야 합니다.'
  }),
  time: z.string().regex(/^\d{2}:\d{2}:\d{2}$/, {
    message: '시간은 "HH:mm:ss" 형식이어야 합니다.'
  })
});
export const stringWithNoneEmpty = (message?: string) =>
  z.string().nonempty({ message: message }).default('');
export const stringWithNullable = z.string().nullable().default(null);

export const _OutReferrerDtSchema = _InputReferrerDtSchema.transform(
  transformToOutputReferrerDt
);
// 공통 입력 스키마 (_input): UI에서 받은 값
export const _InputCodeIdSchema = z
  .string()
  .or(z.number())
  .nullish()
  .default(null);

// 공통 출력 스키마 (_out): 변환 후 제출용 값
const _OutCodeIdSchema = z.number().nullable().default(null);

export const _InputCodeIdConvertSchema = _InputCodeIdSchema
  .transform(transformToInputCodeId)
  .pipe(_InputCodeIdSchema);

export const _OutCodeIdConvertSchema = _InputCodeIdSchema
  .transform(transformToSubmitCodeId)
  .pipe(_OutCodeIdSchema);

// 각 codeId에 대한 입력 및 출력 타입 정의
export const _InputGenderCodeIdSchema = _InputCodeIdSchema.transform(
  transformToInputCodeId
);
export const _OutGenderCodeIdSchema = _InputCodeIdSchema
  .transform(transformToSubmitCodeId)
  .pipe(_OutCodeIdSchema);

export const _InputVisitCodeIdSchema = _InputCodeIdSchema.transform(
  transformToInputCodeId
);
export const _OutVisitCodeIdSchema = _InputCodeIdSchema
  .transform(transformToSubmitCodeId)
  .pipe(_OutCodeIdSchema);

export const _InputConsciousnessCodeIdSchema = _InputCodeIdSchema.transform(
  transformToInputCodeId
);
export const _OutConsciousnessCodeIdSchema = _InputCodeIdSchema
  .transform(transformToSubmitCodeId)
  .pipe(_OutCodeIdSchema);

export const _InputMemoCodeIdSchema = _InputCodeIdSchema.transform(
  transformToInputCodeId
);
export const _OutMemoCodeIdSchema = _InputCodeIdSchema
  .transform(transformToSubmitCodeId)
  .pipe(_OutCodeIdSchema);

export const _InputReferCodeIdSchema = _InputCodeIdSchema.transform(
  transformToInputCodeId
);
export const _OutReferCodeIdSchema = _InputCodeIdSchema
  .transform(transformToSubmitCodeId)
  .pipe(_OutCodeIdSchema);

export const _InputSeverityCodeIdSchema = _InputCodeIdSchema.transform(
  transformToInputCodeId
);
export const _OutSeverityCodeIdSchema = _InputCodeIdSchema
  .transform(transformToSubmitCodeId)
  .pipe(_OutCodeIdSchema);
export const _InputReferrerCodeIdInputSchema = _InputCodeIdSchema.transform(
  transformToInputCodeId
); // UI에서 string으로 받음

export const _InputReferrerCodeIdSchema = _InputCodeIdSchema.transform(
  transformToInputCodeId
);
export const _OutReferrerCodeIdSchmea = _InputCodeIdSchema.transform(
  transformToSubmitCodeId
);
export const _InputLocationCodeIdSchema = _InputCodeIdSchema.transform(
  transformToInputCodeId
);
export const _OutLocationCodeIdSchema = _InputCodeIdSchema
  .transform(transformToSubmitCodeId)
  .pipe(_OutCodeIdSchema);

export const _InputVitalSignSchema = z
  .string()
  .nullable()
  .default(null)
  .transform(transformInputVitalSigns);

export const _OutputVitalSignSchema = z
  .object({
    sys: z.string(),
    dia: z.string(),
    heartRate: z.string(),
    breathRate: z.string(),
    oxygen: z.string(),
    temperature: z.string(),
    glucose: z.string()
  })
  .transform(transformOutputVitalSigns);

export const _InputPatientInfoSchema = z
  .object({
    name: z.string().nullable().default(null),
    age: z.string().nullable().default(null),
    genderCodeNm: z.string().nullable().default(null)
  })
  .transform(transformToInputPatientInfo);

export const _OutputPatientInfoSchema = _InputPatientInfoSchema.transform(
  transformToOutputPatientInfo
);

export const _InputPatientBedSchema = z.object({
  bedId: z.string().nullable().default(null),
  zoneName: z.string().nullable().default(null),
  bedName: z.string().nullable().default(null)
});

export const _OutputPatientBedSchema = _InputPatientBedSchema.transform(
  (val) => {
    if (val.bedId === null) {
      return null;
    }

    return val.bedId?.length > 0 ? val.bedId : null;
  }
);

export const _InputTextSchema = z
  .string()
  .nullable()
  .default(null)
  .transform(transformToInputText);
export const _InputNumberSchema = z
  .number()
  .nullable()
  .default(null)
  .transform(transformToInputNumber);
export const _OutputNumberSchema = z
  .number()
  .nullable()
  .optional()
  .transform(transformToOutputNumber);
export const _OutputTextSchema = z
  .string()
  .nullable()
  .optional()
  .transform(transformToOutputText);

export const _InputBooleanSchema = z
  .boolean()
  .nullable()
  .default(null)
  .transform(transformToInputBoolean);
export const _OutBooleanSchema = z
  .boolean()
  .nullable()
  .default(null)
  .transform(transformToOutputBoolean);
export const _InputTextArraySchema = z
  .union([z.string(), z.array(z.string())])
  .nullable()
  .default(null)
export const _OutputTextArraySchema = z
  .array(z.string())
  .nullable()
  .optional()
// 타입 추출
export type _InputGenderCodeId = z.infer<typeof _InputGenderCodeIdSchema>;
export type _OutGenderCodeId = z.infer<typeof _OutGenderCodeIdSchema>;

export type _InputVisitCodeId = z.infer<typeof _InputVisitCodeIdSchema>;
export type _OutVisitCodeId = z.infer<typeof _OutVisitCodeIdSchema>;

export type _InputConsciousnessCodeId = z.infer<
  typeof _InputConsciousnessCodeIdSchema
>;
export type _OutConsciousnessCodeId = z.infer<
  typeof _OutConsciousnessCodeIdSchema
>;

export type _InputMemoCodeId = z.infer<typeof _InputMemoCodeIdSchema>;
export type _OutMemoCodeId = z.infer<typeof _OutMemoCodeIdSchema>;

export type _InputReferCodeId = z.infer<typeof _InputReferCodeIdSchema>;
export type _OutReferCodeId = z.infer<typeof _OutReferCodeIdSchema>;

export type _InputSeverityCodeId = z.infer<typeof _InputSeverityCodeIdSchema>;
export type _OutSeverityCodeId = z.infer<typeof _OutSeverityCodeIdSchema>;

export type _InputLocationCodeId = z.infer<typeof _InputLocationCodeIdSchema>;
export type _OutLocationCodeId = z.infer<typeof _OutLocationCodeIdSchema>;

export type _InputText = z.infer<typeof _InputTextSchema>;
export type _InputTextArray = z.infer<typeof _InputTextArraySchema>;
export type _InputReferrerDt = z.infer<typeof _InputReferrerDtSchema>;
export type _InputReferrerCodeId = z.infer<
  typeof _InputReferrerCodeIdInputSchema
>;

export type _InputVitalSigns = z.infer<typeof _InputVitalSignSchema>;
export type _OutputVitalSigns = z.infer<typeof _OutputVitalSignSchema>;

export type _InputPatientInfo = z.infer<typeof _InputPatientInfoSchema>;
export type _InputPatientBed = z.infer<typeof _InputPatientBedSchema>;

/**
 * ReferrerPatientInputFieldSchema
 */

export const _InputReferrerPatientFieldSchema = z.string().optional();
export type _InputReferrerPatientField = z.infer<
  typeof _InputReferrerPatientFieldSchema
>;

export const _InputReferrerPatientReferrerNameFieldSchema = z.string();
export type _InputReferrerPatientReferrerNameField = z.infer<
  typeof _InputReferrerPatientReferrerNameFieldSchema
>;

export type _OutReferrerDtSchemaType = z.infer<typeof _OutReferrerDtSchema>;
