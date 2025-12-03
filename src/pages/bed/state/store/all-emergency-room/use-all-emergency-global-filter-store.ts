import { create } from 'zustand';
/**
 * @todo zustand action과 value를 분리하여 사용할 수 있도록 수정
 */
interface GlobalFilterStore {
  globalFilter: string;
}
const initialValue = {
  globalFilter: ''
};
export const useBedPageAllEmergencyGlobalFilterStore =
  create<GlobalFilterStore>()(() => initialValue);

export const setBedPageAllEmergencyGlobalFilter = (value: string) =>
  useBedPageAllEmergencyGlobalFilterStore.setState({ globalFilter: value });

export const resetBedPageAllEmergencyGlobalFilter = () =>
  useBedPageAllEmergencyGlobalFilterStore.setState(initialValue);
