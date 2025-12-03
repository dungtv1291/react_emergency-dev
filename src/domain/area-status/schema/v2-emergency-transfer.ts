import { z } from 'zod';

// Định nghĩa schema cho hospitalResponses
// Sửa schema để chấp nhận null cho các trường có thể null dựa trên dữ liệu thực tế

export const hospitalResponseSchema = z.object({
  id: z.string(),
  linkedPatientId: z.string(),
  responseHospitalId: z.string(),
  responseHospitalName: z.string(),
  responseHospitalTypeCodeId: z.number(),
  responseHospitalTypeCodeName: z.string(),
  responseStatusCodeId: z.number().nullable(), // Có thể null
  responseStatusCodeName: z.string().nullable(), // Có thể null
});

// Định nghĩa schema cho patient
export const patientSchema = z.object({
  id: z.string(),
  transferPatientId: z.string(),
  patientId: z.string().nullable(),
  patientName: z.string().nullable(),
  patientAge: z.string().nullable(),
  patientGenderCodeId: z.number().nullable(),
  patientGenderCodeName: z.string().nullable(),
  diagnosis: z.string().nullable(),
  symptoms: z.string().nullable(),
  referralReason: z.string(),
  vitalSigns: z.string(),
  consciousnessCodeId: z.number().nullable(),
  consciousnessCodeName: z.string().nullable(),
  departmentId: z.string(),
  departmentName: z.string(),
  severityCodeId: z.number().nullable(),
  severityCodeName: z.string().nullable(),
  isolationNeeded: z.boolean(),
  requestHospitalId: z.string(),
  requestHospitalName: z.string(),
  requestHospitalTypeName: z.string().nullable(),
  requestStatusCodeId: z.number(),
  requestStatusCodeName: z.string(),
  referrerDt: z.string(),
  confirmedHospitalId: z.string().nullable(), // Có thể null
  confirmedHospitalName: z.string().nullable(), // Có thể null
  confirmedDt: z.string().nullable(), // Có thể null
  firstRegisterDate: z.string(),
});

// Định nghĩa schema chính cho v2EmergencyTransfer
export const v2EmergencyTransferSchema = z.object({
  patient: patientSchema,
  hospitalResponses: z.array(hospitalResponseSchema),
});

export type V2EmergencyTransferSchema = z.infer<typeof v2EmergencyTransferSchema>;

export const responseV2EmergencyTransferSchema = z.array(v2EmergencyTransferSchema);
export type ResponseV2EmergencyTransferSchema = z.infer<
  typeof responseV2EmergencyTransferSchema
>;
