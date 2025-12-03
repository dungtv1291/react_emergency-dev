import { sessionStorageUtil } from '@/utils/storage-utils';
import { ColumnFiltersState } from '@tanstack/react-table';
import { create } from 'zustand';

interface AssignedGlobalColumnFilterStore {
  columnFilters: ColumnFiltersState;
}

export const ASSIGNED_FILTER_KEY = 'bedPageassignedRoomColumnFilters';

const initialValue = {
  columnFilters: []
};

export const useBedPageAssignedGlobalColumnFilterStore =
  create<AssignedGlobalColumnFilterStore>()(() => ({
    columnFilters:
      sessionStorageUtil.get<ColumnFiltersState>(ASSIGNED_FILTER_KEY) ??
      initialValue.columnFilters
  }));

export const setBedPageAssignedGlobalColumnFilter = (zoneName: string) =>
  useBedPageAssignedGlobalColumnFilterStore.setState((state) => {
    const prev = state.columnFilters.find((f) => f.id === 'bed');
    const values = Array.isArray(prev?.value) ? prev.value : [];

    if (values.includes(zoneName)) return state;

    const newFilters = [
      ...state.columnFilters.filter((f) => f.id !== 'bed'),
      { id: 'bed', value: [zoneName] }
    ];

    sessionStorageUtil.set(ASSIGNED_FILTER_KEY, newFilters);
    return { columnFilters: newFilters };
  });
  // useBedPageAssignedGlobalColumnFilterStore.setState((state) => {
  //   const hasValue =
  //     state.columnFilters.filter((f) => f.value.includes(zoneName)).length > 0;

  //   if (hasValue) return state;

  //   const newFilters = [{ id: 'bed', value: zoneName }];

  //   sessionStorageUtil.set(ASSIGNED_FILTER_KEY, newFilters);

  //   return {
  //     ...state,
  //     columnFilters: newFilters
  //   };
  // });

export const resetBedPageAssignedBedZoneColumnFilter = () =>
  useBedPageAssignedGlobalColumnFilterStore.setState((state) => {
    const newFilters = state.columnFilters.filter((f) => f.id !== 'bed');

    sessionStorageUtil.set(ASSIGNED_FILTER_KEY, newFilters);

    return {
      columnFilters: newFilters
    };
  });

export const removeBedPageAssignedBedZoneColumnFilter = (
  zoneName: string
) =>
  useBedPageAssignedGlobalColumnFilterStore.setState((state) => {
    const prev = state.columnFilters.find((f) => f.id === 'bed');
    const values = Array.isArray(prev?.value) ? prev.value : [];

    const filteredValues = values.filter((v) => v !== zoneName);
    const newFilters = filteredValues.length
      ? [
          ...state.columnFilters.filter((f) => f.id !== 'bed'),
          { id: 'bed', value: filteredValues }
        ]
      : state.columnFilters.filter((f) => f.id !== 'bed');

    sessionStorageUtil.set(ASSIGNED_FILTER_KEY, newFilters);
    return { columnFilters: newFilters };
  });
