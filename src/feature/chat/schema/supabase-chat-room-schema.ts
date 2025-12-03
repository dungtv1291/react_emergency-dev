import { z } from 'zod';
import { ROOM_TYPE } from '../const/const-chat-room';

export const supabaseChatRoomSchema = z.object({
  room_id: z.string(),
  room_type: z.nativeEnum(ROOM_TYPE)
});

export type SupabaseChatRoom = z.infer<typeof supabaseChatRoomSchema>;
