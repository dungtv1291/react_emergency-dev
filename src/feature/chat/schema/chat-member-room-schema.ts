import { z } from 'zod';
import { chatMemberSchema } from './chat-member-schema';

export const chatMemberRoomSchema = z.object({
  ...chatMemberSchema.shape
});
export type ChatMemberRoom = z.infer<typeof chatMemberRoomSchema>;
export const chatMemberRoomListSchema = z.array(chatMemberRoomSchema);

export type ChatMemberRoomList = z.infer<typeof chatMemberRoomListSchema>;
