import { sessionStorageUtil } from '@/utils/storage-utils';
import { create } from 'zustand';

interface ResourcePageTabsStore {
  activeTab: string;
}

export enum INITIAL_RESOURCE_PAGE_TAB_VALUES {
  DISEASE = 'DISEASE',
  SYMPTOM = 'SYMPTOM'
}
const ACTIVE_TAB_KEY = 'resource-page-active-tab';

const initialValue = {
  activeTab:
    sessionStorageUtil.get<INITIAL_RESOURCE_PAGE_TAB_VALUES>(
      ACTIVE_TAB_KEY,
      INITIAL_RESOURCE_PAGE_TAB_VALUES.DISEASE
    ) || INITIAL_RESOURCE_PAGE_TAB_VALUES.DISEASE
};

export const useResourcePageTabsStore = create<ResourcePageTabsStore>()(
  () => initialValue
);

export const setResourcePageTabsActiveTab = (tab: string) =>
  useResourcePageTabsStore.setState(() => {
    sessionStorageUtil.set(ACTIVE_TAB_KEY, tab);
    return {
      activeTab: tab
    };
  });

export const resetResourcePageTabsActiveTab = () =>
  useResourcePageTabsStore.setState(() => {
    sessionStorageUtil.remove(ACTIVE_TAB_KEY);
    return {
      activeTab: INITIAL_RESOURCE_PAGE_TAB_VALUES.DISEASE
    };
  });
