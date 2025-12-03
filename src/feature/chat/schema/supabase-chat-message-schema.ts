import { z } from 'zod';
import { CHAT_MESSAGE_TYPE } from '../const/const-chat-message';

export const supabaseChatMessageSchema = z.object({
  room_id: z.string(),
  msg_id: z.string(),
  sender_id: z.string(),
  msg_type: z.nativeEnum(CHAT_MESSAGE_TYPE),
  created_at: z.string()
});

export type SupabaseChatMessage = z.infer<typeof supabaseChatMessageSchema>;
