/**
 * @description
 * 현재 채팅방, 참여중인 방 목록 상태 관리
 */

// src/stores/useChatRoomStore.ts
// ✅ 채팅방 Store (roomId 기반 HashMap)
import { create } from 'zustand';
import { ROOM_TYPE } from '../../const/const-chat-room';
import { ChatRoom } from '../../schema/chat-room-schema';

interface ChatRoomState {
  normalRooms: Record<string, ChatRoom>;
  transferRooms: Record<string, ChatRoom>;
  currentRoomId: string | null;
  getRoomById: (roomId: string) => ChatRoom | null;
  getTotalMessageUnread: () => number;
}

interface ChatRoomMethods {
  addRoom: (room: ChatRoom) => void;
  removeRoom: (
    roomId: string,
    roomType: (typeof ROOM_TYPE)[keyof typeof ROOM_TYPE]
  ) => void;
  setRooms: (rooms: ChatRoom[]) => void;
  setCurrentRoomId: (roomId: string | null) => void;
  getCurrentRoom: () => ChatRoom | null;
  getRoomById: (roomId: string) => ChatRoom | null;
  updateRoom: (roomId: string, updates: Partial<ChatRoom>) => void;
  getCurrentRoomId: () => string | null;
  clearRoomChat: () => void;
}

export const useChatRoomStore = create<ChatRoomState>((_, getState) => ({
  normalRooms: {},
  transferRooms: {},
  currentRoomId: null,
  getRoomById: (roomId: string) => {
    const state = getState();
    const { normalRooms, transferRooms } = state;
    return normalRooms[roomId] || transferRooms[roomId] || null;
  },
  getTotalMessageUnread: () => {
    const state = getState();
    const { normalRooms, transferRooms } = state;
    const normalUnread = Object.values(normalRooms).reduce(
      (sum, room) => sum + (room.unreadMessageCount || 0),
      0
    );
    const transferUnread = Object.values(transferRooms).reduce(
      (sum, room) => sum + (room.unreadMessageCount || 0),
      0
    );
    return normalUnread + transferUnread;
  }
}));

export const chatRoomStoreMethods: ChatRoomMethods = {
  addRoom: (room: ChatRoom) => {
    useChatRoomStore.setState((state) => {
      if (room.roomType === ROOM_TYPE.NORMAL) {
        return {
          normalRooms: { ...state.normalRooms, [room.roomId]: room }
        };
      }
      return {
        transferRooms: { ...state.transferRooms, [room.roomId]: room }
      };
    });
  },
  setRooms: (rooms: ChatRoom[]) => {
    useChatRoomStore.setState((state) => {
      const newNormalRooms = rooms
        .filter((room) => room.roomType === ROOM_TYPE.NORMAL)
        .reduce(
          (acc, room) => {
            acc[room.roomId] = room;
            return acc;
          },
          {} as Record<string, ChatRoom>
        );

      const newTransferRooms = rooms
        .filter((room) => room.roomType === ROOM_TYPE.TRANSFER)
        .reduce(
          (acc, room) => {
            acc[room.roomId] = room;
            return acc;
          },
          {} as Record<string, ChatRoom>
        );

      return {
        normalRooms: { ...state.normalRooms, ...newNormalRooms },
        transferRooms: { ...state.transferRooms, ...newTransferRooms }
      };
    });
  },
  setCurrentRoomId: (roomId: string | null) => {
    useChatRoomStore.setState({ currentRoomId: roomId });
  },
  getCurrentRoom: () => {
    const state = useChatRoomStore.getState();
    const { currentRoomId, normalRooms, transferRooms } = state;

    if (!currentRoomId) return null;

    return normalRooms[currentRoomId] || transferRooms[currentRoomId] || null;
  },
  removeRoom: (
    roomId: string,
    roomType: (typeof ROOM_TYPE)[keyof typeof ROOM_TYPE]
  ) => {
    useChatRoomStore.setState((state) => {
      if (roomType === ROOM_TYPE.NORMAL) {
        const { [roomId]: _, ...rest } = state.normalRooms;
        return { normalRooms: rest };
      }
      const { [roomId]: _, ...rest } = state.transferRooms;
      return { transferRooms: rest };
    });
  },
  getRoomById: (roomId: string) => {
    const state = useChatRoomStore.getState();
    const { normalRooms, transferRooms } = state;
    return normalRooms[roomId] || transferRooms[roomId] || null;
  },
  updateRoom: (roomId: string, updates: Partial<ChatRoom>) => {
    useChatRoomStore.setState((state) => {
      const updatedNormalRooms = { ...state.normalRooms };
      const updatedTransferRooms = { ...state.transferRooms };

      if (updatedNormalRooms[roomId]) {
        updatedNormalRooms[roomId] = {
          ...updatedNormalRooms[roomId],
          ...updates
        };
      } else if (updatedTransferRooms[roomId]) {
        updatedTransferRooms[roomId] = {
          ...updatedTransferRooms[roomId],
          ...updates
        };
      }

      return {
        normalRooms: updatedNormalRooms,
        transferRooms: updatedTransferRooms
      };
    });
  },
  getCurrentRoomId: () => {
    const state = useChatRoomStore.getState();
    return state.currentRoomId;
  },

  clearRoomChat: () => {
    useChatRoomStore.setState({
      normalRooms: {},
      transferRooms: {},
      currentRoomId: null
    });
  }
};
