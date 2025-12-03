import { z } from 'zod';
import { CHAT_MEMBER_STATUS } from '../const/const-chat-member';

export const supabaseChatMemberSchema = z.object({
  room_id: z.string(),
  mber_id: z.string(),
  status: z.enum([
    CHAT_MEMBER_STATUS.PENDING,
    CHAT_MEMBER_STATUS.ACTIVE,
    CHAT_MEMBER_STATUS.INACTIVE
  ]),
  // created_at: z.string().nullable(),
  last_entry_time: z.string().nullable(),
  first_entry_time: z.string().nullable()
});

export type SupabaseChatMember = z.infer<typeof supabaseChatMemberSchema>;
export const supabaseChatMemberListSchema = z.array(supabaseChatMemberSchema);
export type SupabaseChatMemberList = z.infer<
  typeof supabaseChatMemberListSchema
>;
