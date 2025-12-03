import { sessionStorageUtil } from '@/utils/storage-utils';
import { create } from 'zustand';


export enum INITIAL_CROWDING_TABLE_EXPAND {
  TRUE = 1,
  FALSE = 0
}
interface GlobalExpandStore {
  isExpanded: boolean;
}

const CROWDING_TABLE_EXPAND_KEY = 'crowding-table-expand';

const initialValue = {
  isExpanded:
  sessionStorageUtil.get<INITIAL_CROWDING_TABLE_EXPAND>(CROWDING_TABLE_EXPAND_KEY, INITIAL_CROWDING_TABLE_EXPAND.FALSE) === INITIAL_CROWDING_TABLE_EXPAND.TRUE ? true : false
};

export const useCrowdingTableExpandStore = create<GlobalExpandStore>()(
  () =>  initialValue
);

export const setCrowdingTableExpand = (isExpanded: boolean) =>
  useCrowdingTableExpandStore.setState(() => {
    sessionStorageUtil.set(CROWDING_TABLE_EXPAND_KEY, isExpanded ? INITIAL_CROWDING_TABLE_EXPAND.TRUE : INITIAL_CROWDING_TABLE_EXPAND.FALSE);
    return {
      isExpanded
    };
  });