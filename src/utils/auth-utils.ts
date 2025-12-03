import { clearTokensWithLogout } from '@/global-state/store/use-global-auth-store';
import { closeAllGlobalAlertDialog } from '@/global-state/store/use-glabal-alert-dialog';
import { closeAllGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import { clearMenuDataOnLogout } from '@/utils/menu-storage-utils';
import { sessionStorageUtil } from '@/utils/storage-utils';
import { FILTER_KEY } from '@/pages/bed/state/store/all-emergency-room/use-all-emergency-global-column-filter-store';
import { setGlobalChatSheetClose } from '@/feature/chat/state/store/use-chat-sheet-store';
import { chatRoomStoreMethods } from '@/feature/chat/state/store/use-chat-room-store';

// import { useQueryClient } from '@tanstack/react-query';
/**
 * Comprehensive logout function that clears all data and redirects to login
 * Used when refresh token fails or authentication errors occur
 */
export const handleComprehensiveLogout = () => {
  closeAllGlobalDialog();
  closeAllGlobalAlertDialog(); // Alternative method

  // Clear all auth tokens and state
  clearTokensWithLogout();

  // Clear menu data
  clearMenuDataOnLogout();

  // close chat sheet
  setGlobalChatSheetClose();

  // clear chat store
  chatRoomStoreMethods.clearRoomChat();

  // Clear all session storage keys
  sessionStorageUtil.remove(FILTER_KEY);
  sessionStorageUtil.remove('bed-page-active-tab');
  sessionStorageUtil.remove('bedPageColumnFilters');
  sessionStorageUtil.remove('useAssignsMapViewScale');
  sessionStorageUtil.remove('facetedFilter-진료 필요');
  sessionStorageUtil.remove('facetedFilter-진료 불필요');
  sessionStorageUtil.remove('bedPageassignedRoomColumnFilters');
  sessionStorageUtil.remove('crowding-table-expand');
  sessionStorageUtil.remove('bed-page-emergency-expand');
  sessionStorageUtil.remove('bed-page-assigned-expand');
  sessionStorageUtil.remove('transfer-page-active-tab');
  sessionStorageUtil.remove('resource-page-active-tab');
};
