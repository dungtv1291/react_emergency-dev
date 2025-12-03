import { z } from 'zod';

// subDeptIds의 각 항목에 대한 스키마 정의
export const subDeptSchema = z.object({
  departmentID: z.string(),
  departmentNm: z.string()
});

// 회원 정보 전체 스키마 정의
export const memberSchema = z.object({
  memberID: z.string(),
  memberName: z.string(),
  mobile: z.string(),
  memberEmail: z.string().nullable(),
  hospitalId: z.string().nullable(),
  hospitalNm: z.string().nullable(),
  mainDeptId: z.string().nullable(),
  mainDeptNm: z.string().nullable(),
  subDeptIds: z.array(subDeptSchema).nullable(),
  prmdId: z.string().nullable().optional(),
  prmdNm: z.string().nullable().optional(),
  authorCodeNm: z.string().nullable(),
  authorCode: z.string().nullable(),
  memberStatus: z.string().nullable(),
  memberStatusNm: z.string().nullable(),
  approveDt: z.string().nullable(),
  jobCode: z.string().nullable(),
  jobCodeNm: z.string().nullable()
});

export type MemberSchema = z.infer<typeof memberSchema>;
