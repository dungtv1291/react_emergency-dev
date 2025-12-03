import { create } from 'zustand';

// 채팅 사이드바 상태 타입
interface ChatSidebarState {
  // 사이드바 열림/닫힘 상태
  isOpen: boolean;
  // 사이드바 열기
  open: () => void;
  // 사이드바 닫기
  close: () => void;
  // 사이드바 토글(열려있으면 닫고, 닫혀있으면 열기)
  toggle: () => void;
}

/**
 * 채팅 사이드바 상태 관리 스토어
 */
export const useChatSidebarStore = create<ChatSidebarState>((set) => ({
  // 기본 상태는 모바일에서는 닫힘, 데스크톱에서는 열림
  isOpen: window.innerWidth > 768,

  // 사이드바 열기
  open: () => set({ isOpen: true }),

  // 사이드바 닫기
  close: () => set({ isOpen: false }),

  // 사이드바 토글
  toggle: () => set((state) => ({ isOpen: !state.isOpen }))
}));
