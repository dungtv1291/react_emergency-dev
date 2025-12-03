import { sessionStorageUtil } from '@/utils/storage-utils';
import { create } from 'zustand';

interface TransferPageTabsStore {
  activeTab: string;
}

export enum INITIAL_TRANFER_PAGE_TAB_VALUES {
  EMERGENCY = 'EMERGENCY',
  REGULAR = 'REGULAR'
}
const ACTIVE_TAB_KEY = 'transfer-page-active-tab';

const initialValue = {
  activeTab:
    sessionStorageUtil.get<INITIAL_TRANFER_PAGE_TAB_VALUES>(
      ACTIVE_TAB_KEY,
      INITIAL_TRANFER_PAGE_TAB_VALUES.EMERGENCY
    ) || INITIAL_TRANFER_PAGE_TAB_VALUES.EMERGENCY
};

export const useTransferPageTabsStore = create<TransferPageTabsStore>()(
  () => initialValue
);

export const setTransferPageTabsActiveTab = (tab: string) =>
  useTransferPageTabsStore.setState(() => {
    sessionStorageUtil.set(ACTIVE_TAB_KEY, tab);
    return {
      activeTab: tab
    };
  });

export const resetTransferPageTabsActiveTab = () =>
  useTransferPageTabsStore.setState(() => {
    sessionStorageUtil.remove(ACTIVE_TAB_KEY);
    return {
      activeTab: INITIAL_TRANFER_PAGE_TAB_VALUES.EMERGENCY
    };
  });
