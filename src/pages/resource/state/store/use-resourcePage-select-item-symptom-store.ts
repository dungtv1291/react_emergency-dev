import { create } from 'zustand';

interface ResourcePageSelectItemSymptomStore {
  departmentSelected: string;
  departmentSubSelected: string;
}


const initialValue = {
  departmentSelected: '',
  departmentSubSelected: '',
};

export const useResourcePageSelectItemSymptomStore = create<ResourcePageSelectItemSymptomStore>()(
  () => initialValue
);

export const setResourcePaegSelectItem = (department?: string, departmentSub?: string) =>
  useResourcePageSelectItemSymptomStore.setState((prev) => {
    return {
      departmentSelected: department || prev.departmentSelected,
      departmentSubSelected: departmentSub || prev.departmentSubSelected
    };
  });

export const resetResourcePageSelectItem = () =>
  useResourcePageSelectItemSymptomStore.setState(() => {
    return {
      departmentSelected: '',
      departmentSubSelected: ''
    };
  });
