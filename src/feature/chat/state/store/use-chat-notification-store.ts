/**
 * @description
 * 전체 알림(미 읽음 메시지등)
 */
// src/stores/useNotificationStore.ts
import { create } from 'zustand';
interface Notification {
  messageId: string;
  content: string;
}

interface NotificationStore {
  unreadMap: Record<string, Notification[]>;
  addNotification: (roomId: string, n: Notification) => void;
  clearRoomNotifications: (roomId: string) => void;
}

export const useNotificationStore = create<NotificationStore>((set) => ({
  unreadMap: {},
  addNotification: (roomId, n) =>
    set((state) => {
      const list = state.unreadMap[roomId] || [];
      return {
        unreadMap: {
          ...state.unreadMap,
          [roomId]: [...list, n]
        }
      };
    }),
  clearRoomNotifications: (roomId) =>
    set((state) => {
      const { [roomId]: _, ...rest } = state.unreadMap;
      return { unreadMap: rest };
    })
}));
