import { z } from 'zod';

// 회원 승인 상태 수정 요청 스키마
export const memberApprovalStatusSchema = z.object({
  memberIds: z.array(z.string()),
  status: z.string()
});

export type MemberApprovalStatusSchema = z.infer<typeof memberApprovalStatusSchema>;

// 회원 승인 상태 수정 응답 스키마
export const memberApprovalStatusResponseSchema = z.object({
  resultCode: z.number(),
  resultMessage: z.string(),
  result: z.record(z.unknown())
});

export type MemberApprovalStatusResponseSchema = z.infer<typeof memberApprovalStatusResponseSchema>;
