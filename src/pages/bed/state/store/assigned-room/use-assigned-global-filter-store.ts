import { create } from 'zustand';

interface AssignedGlobalFilterStore {
  globalFilter: String;
}

const initialValue = {
  globalFilter: ''
};

export const useBedPageAssignedGlobalFilterStore =
  create<AssignedGlobalFilterStore>()(() => initialValue);

export const setBedPageAssignedGlobalFilter = (value: string) =>
  useBedPageAssignedGlobalFilterStore.setState({ globalFilter: value });

export const resetBedPageAssignedGlobalFilter = () =>
  useBedPageAssignedGlobalFilterStore.setState(initialValue);
