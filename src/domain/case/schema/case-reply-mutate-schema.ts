import { z } from 'zod';

// 댓글 삭제 스키마
export const caseReplyDeleteSchema = z.object({
  commentId: z.number(),
  useAt: z.boolean()
});

export type CaseReplyDeleteSchema = z.infer<typeof caseReplyDeleteSchema>;

// 댓글 수정
export const caseReplyPutSchema = z.object({
  commentId: z.number(),
  commentCn: z.string()
});

export type CaseReplyPutSchema = z.infer<typeof caseReplyPutSchema>;
