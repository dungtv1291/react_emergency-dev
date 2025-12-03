/**
 * @description
 * 채팅방별 메시지 리스트 관리
 */
// src/stores/useChatMessageStore.ts
import { create } from 'zustand';
import { CHAT_MESSAGE_TYPE } from '../../const/const-chat-message';
import { ChatFileInfo, ChatMessage } from '../../schema/chat-message-schema';
interface RoomMessageData {
  messages: ChatMessage[];
  fileURLs: ChatFileInfo[]; // fileInfo.fileURL 목록
}
interface ChatMessageStore {
  messageMap: Record<string, RoomMessageData>; // string: roomId, RoomMessageData: messages
  setMessages: (roomId: string, msgs: ChatMessage[]) => void;
  setFileMessages: (roomId: string, msgs: ChatMessage[]) => void;
  appendMessage: (roomId: string, msg: ChatMessage) => void;
  clearMessages: (roomId: string) => void;
  getMessages: (roomId: string) => RoomMessageData;
}

export const useChatMessageStore = create<ChatMessageStore>((set, get) => ({
  messageMap: {},
  // 메시지 쿼리를 통한 메시지'들'
  setMessages: (roomId, msgs) =>
    set((state) => {
      const newMessages = msgs; // 정렬된 메시지를 그대로 사용

      return {
        messageMap: {
          ...state.messageMap,
          [roomId]: {
            messages: newMessages,
            fileURLs: state.messageMap[roomId]?.fileURLs || []
          }
        }
      };
    }),
  // 해당 채팅방의 전체 파일 리스트 업데이트
  setFileMessages: (roomId, msgs) =>
    set((state) => {
      const currentFileURLs = state.messageMap[roomId]?.fileURLs || [];
      const mergedFileURLs = currentFileURLs.concat(
        msgs.map((msg) => msg.fileInfo || []).flat()
      );
      const uniqueNewFileURLs = mergedFileURLs.filter(
        (file, index, self) =>
          file &&
          self.findIndex((f) => f.fileURL === file.fileURL) === index
      );
      return {
        messageMap: {
          ...state.messageMap,
          [roomId]: {
            fileURLs: uniqueNewFileURLs,
            messages: state.messageMap[roomId]?.messages || []
          }
        }
      };
    }),
  //단일 메시지
  appendMessage: (roomId, msg) =>
    set((state) => {
      const currentMessages = state.messageMap[roomId]?.messages || [];
      const currentFileURLs = state.messageMap[roomId]?.fileURLs || [];
      const newMessages = currentMessages.concat(msg);

      let newFileURLs = currentFileURLs;
      if (msg.messageType === CHAT_MESSAGE_TYPE.FILE) {
        newFileURLs = currentFileURLs.concat(msg.fileInfo || []);
      }
      return {
        messageMap: {
          ...state.messageMap,
          [roomId]: { messages: newMessages, fileURLs: newFileURLs }
        }
      };
    }),
  clearMessages: (roomId) =>
    set((state) => {
      const { [roomId]: _, ...rest } = state.messageMap;
      return { messageMap: rest };
    }),
  getMessages: (roomId): RoomMessageData => {
    const currentMessages = get().messageMap[roomId]?.messages || [];
    const currentFileURLs = get().messageMap[roomId]?.fileURLs || [];
    return {
      messages: currentMessages,
      fileURLs: currentFileURLs
    };
  }
}));
