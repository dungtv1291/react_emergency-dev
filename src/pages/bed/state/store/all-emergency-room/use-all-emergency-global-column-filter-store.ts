import { sessionStorageUtil } from '@/utils/storage-utils';
import { ColumnFiltersState } from '@tanstack/react-table';
import { create } from 'zustand';
interface GlobalColumnFilterStore {
  columnFilters: ColumnFiltersState;
  // activeTab: string; // 현재 활성화된 탭 상태 추가
}

export const FILTER_KEY = 'bedPageColumnFilters';

const initialValue = {
  columnFilters: []
};

export const useBedPageAllEmergencyColunmFilterStore =
  create<GlobalColumnFilterStore>()(() => ({
    columnFilters:
      sessionStorageUtil.get<ColumnFiltersState>(FILTER_KEY, []) ??
      initialValue.columnFilters
  }));

export const setBedPageAllEmergencyColumnFilter = (zoneName: string) =>
  useBedPageAllEmergencyColunmFilterStore.setState((state) => {
    const prev = state.columnFilters.find((f) => f.id === 'bed');
    const values = Array.isArray(prev?.value) ? prev.value : [];

    if (values.includes(zoneName)) return state;

    const newFilter = { id: 'bed', value: [...values, zoneName] };
    const newFilters = [
      ...state.columnFilters.filter((f) => f.id !== 'bed'),
      newFilter
    ];

    sessionStorageUtil.set(FILTER_KEY, newFilters);
    return { columnFilters: newFilters };
  });

export const resetBedPageAllEmergencyBedZoneColumnFilter = () =>
  useBedPageAllEmergencyColunmFilterStore.setState((state) => {
    const newFilters = state.columnFilters.filter((f) => f.id !== 'bed');

    sessionStorageUtil.set(FILTER_KEY, newFilters);

    return {
      columnFilters: newFilters
    };
  });

export const removeBedPageAllEmergencyBedZoneColumnFilter = (
  zoneName: string
) =>
  useBedPageAllEmergencyColunmFilterStore.setState((state) => {
    const prev = state.columnFilters.find((f) => f.id === 'bed');
    const values = Array.isArray(prev?.value) ? prev.value : [];

    const filteredValues = values.filter((v) => v !== zoneName);
    const newFilters = filteredValues.length
      ? [
          ...state.columnFilters.filter((f) => f.id !== 'bed'),
          { id: 'bed', value: filteredValues }
        ]
      : state.columnFilters.filter((f) => f.id !== 'bed');

    sessionStorageUtil.set(FILTER_KEY, newFilters);
    return { columnFilters: newFilters };
  });
