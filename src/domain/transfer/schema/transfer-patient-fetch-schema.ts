import { z } from 'zod';

// 전원 요청 환자 정보 스키마
export const transferPatientSchema = z.object({
  // nullable일수있는것 확인하기
  id: z.string(),
  referrerDt: z.string(),
  departmentId: z.string(),
  departmentName: z.string(),

  requestStatusCodeId: z.number().nullable(), //
  requestStatusCodeName: z.string().nullable(), //

  vitalSigns: z.string().nullable(), //   "------"
  referralReason: z.string(),
  transferPatientId: z.string(),

  patientId: z.string().nullable(),

  // nullable일수있는것 확인하기
  patientName: z.string().nullable(),
  patientAge: z.string().nullable(),
  patientGenderCodeId: z.number().nullable(),
  patientGenderCodeName: z.string().nullable(),
  diagnosis: z.string().nullable(),
  symptoms: z.string().nullable(),

  consciousnessCodeId: z.number().nullable(),
  consciousnessCodeName: z.string().nullable(),

  severityCodeId: z.number().nullable(),
  severityCodeName: z.string().nullable(),
  isolationNeeded: z.boolean(),
  // isolationContact: z.boolean(),
  // isolationDroplet: z.boolean(),
  // isolationCre: z.boolean(),
  // isolationEtc: z.boolean(),
  requestHospitalId: z.string().nullable(),
  requestHospitalName: z.string().nullable(),
  requestHospitalTypeCodeName: z.string().nullable(),

  confirmedHospitalId: z.string().nullable(),
  confirmedHospitalName: z.string().nullable(), // hospital api 필터링

  confirmedDt: z.string().nullable(),

  firstRegisterDate: z.string(),

  transferType: z.enum(['EMERGENCY', 'GENERAL']).nullable().optional()
});

export type TransferPatient = z.infer<typeof transferPatientSchema>;

// 전원 응답 정보 스키마
export const transferHospitalResponseSchema = z.object({
  id: z.string(),
  linkedPatientId: z.string().nullable(),
  responseHospitalId: z.string(),
  responseHospitalName: z.string(),
  responseHospitalTypeCodeName: z.string(),
  responseHospitalTypeCodeId: z.number(),
  responseStatusCodeId: z.number().nullable(),
  responseStatusCodeName: z.string().nullable()
});

export type TransferHospitalResponse = z.infer<
  typeof transferHospitalResponseSchema
>;

export const transferArrayHospitalResponseSchema = z.array(
  transferHospitalResponseSchema
);

export type TransferArrayHospitalResponse = z.infer<
  typeof transferArrayHospitalResponseSchema
>;

// 개별 전원 상세 스키마 (환자 정보 + 응답 정보)
export const transferRequestSchema = z.object({
  patient: transferPatientSchema,
  // 키 값 responses로 바꾸기
  responses: transferArrayHospitalResponseSchema
});

export type TransferRequestSchema = z.infer<typeof transferRequestSchema>;

// GET 호출 응답 스키마
export const transferListSchema = z.array(transferRequestSchema);
export type TransferListSchema = z.infer<typeof transferListSchema>;

export const transferIncomingSchema = z.object({
  patient: transferPatientSchema,
  response: transferHospitalResponseSchema
});

export type TransferIncomingSchema = z.infer<typeof transferIncomingSchema>;

export const transferIncomingListSchema = z.array(transferIncomingSchema);
export type TransferIncomingListSchema = z.infer<
  typeof transferIncomingListSchema
>;
