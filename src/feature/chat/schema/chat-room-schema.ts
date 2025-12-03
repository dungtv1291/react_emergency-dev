import { z } from 'zod';
import { ROOM_SCOPE, ROOM_TYPE } from '../const/const-chat-room';
import { chatMemberSchema } from './chat-member-schema';

export const chatRoomSchema = z.object({
  roomId: z.string(),
  roomName: z.string(),
  roomType: z.enum([ROOM_TYPE.NORMAL, ROOM_TYPE.TRANSFER]),
  roomScope: z.enum([ROOM_SCOPE.EXTERNAL, ROOM_SCOPE.INTERNAL]),
  lastMessage: z.string().nullable(),
  lastMessageAt: z.string().nullable(), // YYYY-MM-DD HH:MM:SS

  //단일 채팅방 조회 할 때 필요한 정보
  members: z.array(chatMemberSchema),
  unreadMessageCount: z.number(),

  badgeLabel: z.string().nullable(),
  expireAt: z.string().nullable()
});

export type ChatRoom = z.infer<typeof chatRoomSchema>;

export const chatRoomListSchema = z.array(chatRoomSchema);

export type ChatRoomList = z.infer<typeof chatRoomListSchema>;

// 채팅방 생성을 위한 요청 스키마
export const requestChatRoomschema = z.object({
  roomName: z.string(),
  roomType: z.enum([ROOM_TYPE.NORMAL, ROOM_TYPE.TRANSFER]),
  chatSCope: z.enum([ROOM_SCOPE.EXTERNAL, ROOM_SCOPE.INTERNAL])
});

export type RequestChatRoom = z.infer<typeof requestChatRoomschema>;

export const responseChatRoom = z.object({
  resultCode: z.number(),
  resultMessage: z.string(),
  result: z.object({
    chatRoom: chatRoomSchema
  })
});

export type ResponseChatRoom = z.infer<typeof responseChatRoom>;
