import { z } from 'zod';
import { CHAT_MESSAGE_TYPE, FILE_TYPE } from '../const/const-chat-message';

const chatFileInfo = z.object({
  fileURL: z.string(),
  fileType: z.nativeEnum(FILE_TYPE),
  fileName: z.string()
});

export type ChatFileInfo = z.infer<typeof chatFileInfo>;
export const chatMessageSchema = z.object({
  msgId: z.string(),
  roomId: z.string(),
  senderId: z.string(),
  senderName: z.string().nullable(), // 나중에 삭제하기
  messageType: z.nativeEnum(CHAT_MESSAGE_TYPE),
  message: z.string().nullable(),
  fileId: z.string().nullable(),
  fileInfo: z.array(chatFileInfo).nullish(),
  createdAt: z.string(),
  expired: z.boolean(),
  hospitalId: z.string().nullable(),
  hospitalNm: z.string().nullable(),
  departmentId: z.string().nullable(),
  departmentNm: z.string().nullable(),
  prmdId: z.string().nullable(),
  prmdNm: z.string().nullable()
});

export type ChatMessage = z.infer<typeof chatMessageSchema>;

export const chatMessageListSchema = z.array(chatMessageSchema);

export type ChatMessageList = z.infer<typeof chatMessageListSchema>;

export const requestChatMessage = z.object({
  roomId: z.string(),
  message: z.string(),
  messageType: z.nativeEnum(CHAT_MESSAGE_TYPE)
});

export type RequestChatMessage = z.infer<typeof requestChatMessage>;

export const responseChatMessageSchema = z.object({
  resultCode: z.number(),
  resultMessage: z.string(),
  result: z.object({
    chatMessage: chatMessageSchema
  })
});

export type ResponseChatMessage = z.infer<typeof responseChatMessageSchema>;
