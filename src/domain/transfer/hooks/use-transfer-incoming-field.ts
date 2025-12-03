import { usePatientFieldDisabled } from '@/domain/patient/hooks/use-patient-field-disabled';

interface UseTransferIncomingFieldProps {
  patientId: string | null;
  fieldName: 'TRANSFER_RESPONSE';
  requestStatusCodeId: number | null;
}
export const useTransferIncomingField = ({
  patientId,
  requestStatusCodeId,
  fieldName
}: UseTransferIncomingFieldProps) => {
  const fieldStatus = usePatientFieldDisabled({
    patientId: patientId,
    fieldName
  });

  const isDisabled = !!patientId && fieldStatus.disabled;
  const isEditableTransferRequestPatient =
    requestStatusCodeId?.toString() === '20' ||
    requestStatusCodeId?.toString() === '18';

  return {
    isDisabled,
    isEditableTransferRequestPatient
  };
};
