import { sessionStorageUtil } from '@/utils/storage-utils';
import { create } from 'zustand';

interface BedPageTabsStore {
  activeTab: string;
}

export enum INITIAL_BED_PAGE_TAB_VALUES {
  ALL = 'all',
  ASSIGNED = 'assigned'
}
const ACTIVE_TAB_KEY = 'bed-page-active-tab';

const initialValue = {
  activeTab:
    sessionStorageUtil.get<INITIAL_BED_PAGE_TAB_VALUES>(
      ACTIVE_TAB_KEY,
      INITIAL_BED_PAGE_TAB_VALUES.ALL
    ) || INITIAL_BED_PAGE_TAB_VALUES.ALL
};

export const useBedPageTabsStore = create<BedPageTabsStore>()(
  () => initialValue
);

export const setBedPageTabsActiveTab = (tab: string) =>
  useBedPageTabsStore.setState(() => {
    sessionStorageUtil.set(ACTIVE_TAB_KEY, tab);
    return {
      activeTab: tab
    };
  });

export const resetBedPageTabsActiveTab = () =>
  useBedPageTabsStore.setState(() => {
    sessionStorageUtil.remove(ACTIVE_TAB_KEY);
    return {
      activeTab: INITIAL_BED_PAGE_TAB_VALUES.ALL
    };
  });
