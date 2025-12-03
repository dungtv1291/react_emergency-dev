/**
 * @description
 * 초대 알림 수신 목록
 */
// src/stores/useInviteStore.ts
import { create } from 'zustand';

interface ChatInvite {
  roomId: string;
  inviterId: string;
  invitedAt: string;
}

interface InviteStore {
  invites: ChatInvite[];
  addInvite: (invite: ChatInvite) => void;
  clearInvite: (roomId: string) => void;
}

export const useChatInviteStore = create<InviteStore>((set) => ({
  invites: [],
  addInvite: (invite) =>
    set((state) => ({
      invites: [...state.invites, invite]
    })),
  clearInvite: (roomId) =>
    set((state) => ({
      invites: state.invites.filter((i) => i.roomId !== roomId)
    }))
}));
