import { patientVOSchema } from '@/domain/patient/schema/patientVO-schema';
import { z } from 'zod';

export const transferRequestAvailablePatientSchema = z.object({
  ...patientVOSchema.shape,
  transferPatientId: z.string().nullable(), // null이면  전원의뢰가 없던 환자
  transferStatusCodeId: z.number().nullable(), // null이면 전원의뢰가 없던 환자
  transferStatusCodeName: z.string().nullable() // null이면 전원의뢰가 없던 환자
});

export type TransferRequestAvailablePatientSchema = z.infer<
  typeof transferRequestAvailablePatientSchema
>;

export const responseTransferRequestAvailablePatientSchema = z.array(
  transferRequestAvailablePatientSchema
);
export type ResponseTransferRequestAvailablePatientSchema = z.infer<
  typeof responseTransferRequestAvailablePatientSchema
>;
