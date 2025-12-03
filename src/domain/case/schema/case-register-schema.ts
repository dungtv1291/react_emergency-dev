import {
  _InputTextSchema,
  _OutputTextSchema
} from '@/domain/patient/schema/patient-format-input-schema';
import { z } from 'zod';
import { CASE_MAIN_CASE_TYPE } from '../const/const-case-main';

export const caseRegisterSchema = z
  .object({
    caseType: z.nativeEnum(CASE_MAIN_CASE_TYPE),
    transferReceiverId: _InputTextSchema,
    patientUniqueNumber: _InputTextSchema,
    transferDate: _InputTextSchema,
    caseSubject: z
      .string({ required_error: '제목을 입력해주세요.' })
      .nonempty({ message: '제목을 입력해주세요.' }),
    caseContent: z
      .string({ required_error: '내용을 입력해주세요.' })
      .nonempty({ message: '내용을 입력해주세요.' }),
    isPrivate: z.boolean().default(true), //비밀글이 default 값이 true
    password: _InputTextSchema,
    caseOpinion: z
      .string({ required_error: '의견을 입력해주세요.' })
      .nonempty({ message: '의견을 입력해주세요.' })
  })
  .superRefine((data, ctx) => {
    if (data.isPrivate) {
      if (!data.password) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: '비밀번호를 입력해주세요.',
          path: ['password']
        });

        return z.NEVER;
      }
      if (data.password.length !== 6) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: '비밀번호 6자리 입력해주세요.',
          path: ['password']
        });
        return z.NEVER;
      }
    }
  });

export type CaseRegisterSchema = z.infer<typeof caseRegisterSchema>;

export const caseRegisterRequestSchema = z.object({
  caseType: z.nativeEnum(CASE_MAIN_CASE_TYPE),
  transferReceiverId: _OutputTextSchema,
  patientUniqueNumber: _OutputTextSchema,
  transferDate: _OutputTextSchema,
  caseSubject: z.string(),
  caseContent: z.string(),
  caseOpinion: z.string(),
  password: _OutputTextSchema
});

export type CaseRegisterRequestSchema = z.infer<
  typeof caseRegisterRequestSchema
>;
