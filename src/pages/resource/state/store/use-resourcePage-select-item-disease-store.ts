import { create } from 'zustand';

interface ResourcePageSelectItemDiseaseStore {
  departmentSelected: string;
  departmentSubSelected: string;
}


const initialValue = {
  departmentSelected: '',
  departmentSubSelected: '',
};

export const useResourcePageSelectItemDiseaseStore = create<ResourcePageSelectItemDiseaseStore>()(
  () => initialValue
);

export const setResourcePaegSelectItem = (department?: string, departmentSub?: string) =>
  useResourcePageSelectItemDiseaseStore.setState((prev) => {
    return {
      departmentSelected: department || prev.departmentSelected,
      departmentSubSelected: departmentSub || prev.departmentSubSelected
    };
  });

export const resetResourcePageSelectItem = () =>
  useResourcePageSelectItemDiseaseStore.setState(() => {
    return {
      departmentSelected: '',
      departmentSubSelected: ''
    };
  });
