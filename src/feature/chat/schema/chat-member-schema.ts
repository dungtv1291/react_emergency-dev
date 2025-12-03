import { z } from 'zod';
import { CHAT_MEMBER_STATUS } from '../const/const-chat-member';

export const chatMemberSchema = z.object({
  mberId: z.string(),
  mberNm: z.string().nullable(),
  hospitalId: z.string().nullable(),
  hospitalNm: z.string().nullable(),
  departmentId: z.string().nullable(),
  departmentNm: z.string().nullable(),
  prmdNm: z.string().nullable(),
  prmdId: z.string().nullable(),
  firstEntryTime: z.string(),
  lastEntryTime: z.string().nullable(),
  status: z.enum([
    CHAT_MEMBER_STATUS.PENDING,
    CHAT_MEMBER_STATUS.ACTIVE,
    CHAT_MEMBER_STATUS.INACTIVE
  ]),
  roleNm: z.string().nullable()
});
export type ChatMember = z.infer<typeof chatMemberSchema>;
export const chatMemberListSchema = z.array(chatMemberSchema);

export type ChatMemberList = z.infer<typeof chatMemberListSchema>;
