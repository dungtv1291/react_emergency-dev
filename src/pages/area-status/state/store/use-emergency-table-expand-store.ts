import { sessionStorageUtil } from '@/utils/storage-utils';
import { create } from 'zustand';


export enum INITIAL_EMERGENCY_TABLE_EXPAND {
  TRUE = 1,
  FALSE = 0
}
interface GlobalExpandStore {
  isExpanded: boolean;
}

const EMERGENCY_TABLE_EXPAND_KEY = 'emergency-table-expand';

const initialValue = {
  isExpanded:
  sessionStorageUtil.get<INITIAL_EMERGENCY_TABLE_EXPAND>(EMERGENCY_TABLE_EXPAND_KEY, INITIAL_EMERGENCY_TABLE_EXPAND.FALSE) === INITIAL_EMERGENCY_TABLE_EXPAND.TRUE ? true : false
};

export const useEmergencyTableExpandStore = create<GlobalExpandStore>()(
  () =>  initialValue
);

export const setEmergencyTableExpand = (isExpanded: boolean) =>
  useEmergencyTableExpandStore.setState(() => {
    sessionStorageUtil.set(EMERGENCY_TABLE_EXPAND_KEY, isExpanded ? INITIAL_EMERGENCY_TABLE_EXPAND.TRUE : INITIAL_EMERGENCY_TABLE_EXPAND.FALSE);
    return {
      isExpanded
    };
  });