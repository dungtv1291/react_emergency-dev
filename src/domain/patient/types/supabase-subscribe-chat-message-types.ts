import { CHAT_MESSAGE_TYPE } from '@/feature/chat/const/const-chat-message';

export interface GlobalSupabaseChatMessageRealtime {
  room_id: string;
  msg_id: string;
  sender_id: string;
  msg_type: CHAT_MESSAGE_TYPE;
  created_at: string;
}
