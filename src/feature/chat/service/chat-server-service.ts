import { authFetch } from '@/api/authService';
import { CHAT_API_URL } from '@/routes/constant';
import { RequestChatFiles } from '../schema/chat-file-schema';
import { RequestChatInviteMembersSchema } from '../schema/chat-member-invitation-schema';
import { chatMemberListSchema } from '../schema/chat-member-schema';
import {
  RequestChatMessage,
  responseChatMessageSchema
} from '../schema/chat-message-schema';
import { RequestChatRoom } from '../schema/chat-room-schema';
import { NewRoomSchema } from '../schema/new-room-schema';
import {
  RequestChatTransfer,
  responseChatTransferSchema
} from '../schema/chat-transfer-schema';

export const chatServerRoomService = {
  addRoomChat: async (data: NewRoomSchema) => {
    const response = await authFetch(`${CHAT_API_URL}/room`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    });

    return response;
  },
  createChatRoom: async (data: RequestChatRoom) => {
    const response = await authFetch(`${CHAT_API_URL}/room/create`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    });

    return response;
  },
  inviteMembers: async (data: RequestChatInviteMembersSchema) => {
    const { roomId, mberIdList } = data;
    const list = {
      mberIdList
    };
    try {
      const response = await authFetch(
        `${CHAT_API_URL}/room/${roomId}/invite`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(list)
        }
      );
      const validatedData = chatMemberListSchema.parse(response);
      return validatedData;
    } catch (error) {
      console.error('채팅 멤버 초대 오류:', error);
      throw error;
    }
  },
  leaveRoom: async (roomId: string) => {
    try {
      const response = await authFetch(`${CHAT_API_URL}/room/${roomId}/leave`, {
        method: 'POST'
      });

      return response;
    } catch (error) {
      console.error('채팅 룸 삭제 오류:', error);
      throw error;
    }
  },
  
  readRoom: async (roomId: string) => {
    try {
      const response = await authFetch(`${CHAT_API_URL}/room/${roomId}/read`, {
        method: 'POST'
      });

      return response;
    } catch (error) {
      console.error('채팅 룸 읽음 처리 오류:', error);
      throw error;
    }
  }
};

// 채팅 메시지 관련 서비스 (message, file)
export const chatServerMessageService = {
  sendMessage: async (data: RequestChatMessage) => {
    try {
      const response = await authFetch(`${CHAT_API_URL}/message`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      });
      const validatedData = responseChatMessageSchema.parse(response);
      return validatedData;
    } catch (error) {
      console.error('채팅 메시지 전송 오류:', error);
      throw error;
    }
  },
  // file 업로드
  sendFilesMessage: async ({ files, roomId }: RequestChatFiles) => {
    try {
      const q = new URLSearchParams({
        roomId: roomId
      });
      const formData = new FormData();
      files.forEach((file) => {
        formData.append('files', file);
      });

      const response = await authFetch(
        `${CHAT_API_URL}/message/file?${q.toString()}`,
        {
          method: 'POST',
          body: formData
        }
      );
      const validatedData = responseChatMessageSchema.parse(response);
      return validatedData;
    } catch (error) {
      console.error('채팅 이미지 메시지 전송 오류:', error);
      throw error;
    }
  }
};

//전체 채팅
export const chatServerTransferService = {
  createTransferChat: async (values: RequestChatTransfer) => {
    try {
      const res = await authFetch(`${CHAT_API_URL}/room/transfer`, {
        method: 'POST',
        body: JSON.stringify(values),
        headers: {
          'Content-Type': 'application/json'
        }
      });

      const validatedData = responseChatTransferSchema.parse(res);

      return validatedData;
    } catch (error) {
      throw error;
    }
  }
};
