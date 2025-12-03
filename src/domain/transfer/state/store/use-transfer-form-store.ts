import { create } from 'zustand';

interface TransferRequestPatientFormDisabledState {
  isFormDisabled: boolean;
}

export const useTransferRequestPatientFormDisabled =
  create<TransferRequestPatientFormDisabledState>()(() => ({
    isFormDisabled: false
  }));

export const setTransferRequestPatientFormDisabled = (disabled: boolean) => {
  useTransferRequestPatientFormDisabled.setState({ isFormDisabled: disabled });
};

export const resetTransferRequestPatientFormDisabled = () => {
  useTransferRequestPatientFormDisabled.setState({ isFormDisabled: false });
};
