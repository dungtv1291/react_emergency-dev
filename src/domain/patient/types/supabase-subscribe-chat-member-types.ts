import { CHAT_MEMBER_STATUS } from '@/feature/chat/const/const-chat-member';

export type GlobalSupabaseChatMemberRealtime = {
  room_id: string;
  mber_id: string;
  status: CHAT_MEMBER_STATUS;
  created_at: string;
  last_entry_time: string | null;
  first_entry_time: string | null;
};
