import {
  _InputNumberSchema,
  _InputTextSchema
} from '@/domain/patient/schema/patient-format-input-schema';
import { z } from 'zod';
import { CaseDetailSchema, caseDetailSchema } from './case-detail-schema';

export const caseDetailFormSchema = z
  .object({
    ...caseDetailSchema.shape,
    caseOpinion: _InputTextSchema,
    patientUniqueNumber: _InputTextSchema,
    transferDate: _InputTextSchema,
    firstRegisterDateTime: _InputTextSchema,
    lastUpdateDateTime: _InputTextSchema,
    commentCount: _InputNumberSchema,
    password: _InputTextSchema,
    isPrivate: z.boolean().default(false)
  })
  .superRefine((data, ctx) => {
    if (data.isPrivate) {
      if (!data.password || data.password.length !== 6) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: '비밀번호는 6자리입니다.',
          path: ['password']
        });
        return z.NEVER;
      }
    }
  });
export type CaseDetailFormSchema = z.infer<typeof caseDetailFormSchema>;
export const createCaseDetailFormSchema = (detail: CaseDetailSchema) => {
  const {
    caseOpinion,
    firstRegisterDateTime,
    lastUpdateDateTime,
    commentCount,
    transferReceiverId,
    transferReceiverName,
    patientUniqueNumber,
    transferDate,
    ...rest
  } = detail;
  return {
    ...rest,
    transferReceiverId: _InputTextSchema.parse(transferReceiverId),
    transferReceiverName: _InputTextSchema.parse(transferReceiverName),
    patientUniqueNumber: _InputTextSchema.parse(patientUniqueNumber),
    transferDate: _InputTextSchema.parse(transferDate),
    caseOpinion: _InputTextSchema.parse(caseOpinion),
    firstRegisterDateTime: _InputTextSchema.parse(firstRegisterDateTime),
    lastUpdateDateTime: _InputTextSchema.parse(lastUpdateDateTime),
    commentCount: _InputNumberSchema.parse(commentCount),
    password: '',
    isPrivate: true
  };
};
