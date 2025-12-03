import { sessionStorageUtil } from '@/utils/storage-utils';
import { create } from 'zustand';


export enum INITIAL_BED_PAGE_EMERGENCY_EXPAND {
  TRUE = 1,
  FALSE = 0
}
interface GlobalExpandStore {
  isExpanded: boolean;
}

const EMERGENCY_EXPAND_KEY = 'bed-page-emergency-expand';

const initialValue = {
  isExpanded:
  sessionStorageUtil.get<INITIAL_BED_PAGE_EMERGENCY_EXPAND>(EMERGENCY_EXPAND_KEY, INITIAL_BED_PAGE_EMERGENCY_EXPAND.TRUE) === INITIAL_BED_PAGE_EMERGENCY_EXPAND.TRUE ? true : false
};

export const useBedPageAllEmergencyGlobalExpandStore = create<GlobalExpandStore>()(
  () =>  initialValue
);

export const setBedPageAllEmergencyGlobalExpand = (isExpanded: boolean) =>
  useBedPageAllEmergencyGlobalExpandStore.setState(() => {
    sessionStorageUtil.set(EMERGENCY_EXPAND_KEY, isExpanded ? INITIAL_BED_PAGE_EMERGENCY_EXPAND.TRUE : INITIAL_BED_PAGE_EMERGENCY_EXPAND.FALSE);
    return {
      isExpanded
    };
  });