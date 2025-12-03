/**
 * @description
 * 채팅 패널 on/off 상태 관리
 */

import { create } from 'zustand';

interface GlobalChatSheetState {
  isOpen: boolean;
}

const initialState: GlobalChatSheetState = {
  isOpen: false
};
export const useGlobalChatSheetStore = create<GlobalChatSheetState>(() => ({
  ...initialState
}));

export const setGlobalChatSheetOpen = () => {
  useGlobalChatSheetStore.setState({ isOpen: true });
};

export const setGlobalChatSheetClose = () => {
  useGlobalChatSheetStore.setState({ isOpen: false });
};

export const toggleGlobalChatSheet = () => {
  useGlobalChatSheetStore.setState((state) => ({
    isOpen: !state.isOpen
  }));
};
