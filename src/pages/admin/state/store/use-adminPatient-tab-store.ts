import { sessionStorageUtil } from '@/utils/storage-utils';
import { create } from 'zustand';

interface AdminPatientPageTabsStore {
  activeTab: string;
}

export enum INITIAL_ADMIN_PATIENT_PAGE_TAB_VALUES {
  BED = 'BED',
  TRANSFER = 'TRANSFER'
}
const ACTIVE_TAB_KEY = 'admin-patient-page-active-tab';

const initialValue = {
  activeTab:
    sessionStorageUtil.get<INITIAL_ADMIN_PATIENT_PAGE_TAB_VALUES>(
      ACTIVE_TAB_KEY,
      INITIAL_ADMIN_PATIENT_PAGE_TAB_VALUES.TRANSFER
    ) || INITIAL_ADMIN_PATIENT_PAGE_TAB_VALUES.TRANSFER
};

export const useTransferPageTabsStore = create<AdminPatientPageTabsStore>()(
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
      activeTab: INITIAL_ADMIN_PATIENT_PAGE_TAB_VALUES.TRANSFER
    };
  });
