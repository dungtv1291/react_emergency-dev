import { z } from 'zod';
import { ROOM_SCOPE, ROOM_TYPE } from '../const/const-chat-room';

export const newRoomSchema = z.object({
  roomName: z.string().min(1, '방 이름을 입력해주세요.'),
  roomType: z.nativeEnum(ROOM_TYPE),
  chatScope: z.nativeEnum(ROOM_SCOPE),
  transferPatientId: z.string().optional()
});

export type NewRoomSchema = z.infer<typeof newRoomSchema>;
