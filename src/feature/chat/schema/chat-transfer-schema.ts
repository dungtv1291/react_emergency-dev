import { z } from 'zod';
import { ROOM_SCOPE, ROOM_TYPE } from '../const/const-chat-room';
import { chatMemberListSchema } from './chat-member-schema';

export const requestChatTransferSchema = z.object({
  roomName: z.string(),
  hospitalId: z.string(),
  transferPatientId: z.string()
});

export type RequestChatTransfer = z.infer<typeof requestChatTransferSchema>;

export const chatMessageSchema = z.object({
  roomId: z.string(),
  roomName: z.string(),
  roomType: z.enum([ROOM_TYPE.NORMAL, ROOM_TYPE.TRANSFER]),
  roomScope: z.enum([ROOM_SCOPE.EXTERNAL, ROOM_SCOPE.INTERNAL]),
  participantCount: z.number(),
  members: chatMemberListSchema
});

export const responseChatTransferSchema = z.object({
  resultCode: z.number(),
  resultMessage: z.string(),
  result: z.object({
    chatRoom: chatMessageSchema
  })
});

export type ResponseChatTransfer = z.infer<typeof responseChatTransferSchema>;
