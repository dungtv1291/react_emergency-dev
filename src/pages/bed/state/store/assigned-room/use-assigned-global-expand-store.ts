import { sessionStorageUtil } from '@/utils/storage-utils';
import { create } from 'zustand';


export enum INITIAL_BED_PAGE_ASSIGNED_EXPAND {
  TRUE = 1,
  FALSE = 0
}
interface GlobalExpandStore {
  isExpanded: boolean;
}

const ASSIGNED_EXPAND_KEY = 'bed-page-assigned-expand';

const initialValue = {
  isExpanded:
  sessionStorageUtil.get<INITIAL_BED_PAGE_ASSIGNED_EXPAND>(ASSIGNED_EXPAND_KEY, INITIAL_BED_PAGE_ASSIGNED_EXPAND.TRUE) === INITIAL_BED_PAGE_ASSIGNED_EXPAND.TRUE ? true : false
};

export const useBedPageAssignedGlobalExpandStore = create<GlobalExpandStore>()(
  () =>  initialValue
);

export const setBedPageAssignedGlobalExpand = (isExpanded: boolean) =>
  useBedPageAssignedGlobalExpandStore.setState(() => {
    sessionStorageUtil.set(ASSIGNED_EXPAND_KEY, isExpanded ? INITIAL_BED_PAGE_ASSIGNED_EXPAND.TRUE : INITIAL_BED_PAGE_ASSIGNED_EXPAND.FALSE);
    return {
      isExpanded
    };
  });