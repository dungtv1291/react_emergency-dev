import { PatientInputFieldId } from '@/global-state/types/global-realtime-store-type';
import { STATUS } from '../schema/supabase-patient-field-schema';
import { usePatientInputFieldStore } from '../state/store/use-patient-input-field-store';

interface UsePatientFieldDisabledProps {
  patientId?: string | null;
  fieldName: PatientInputFieldId;
}

export const usePatientFieldDisabled = ({
  fieldName,
  patientId
}: UsePatientFieldDisabledProps) => {
  const { fields, currentUser, hospitalId, updaterName } =
    usePatientInputFieldStore();

  if (!patientId)
    return {
      disabled: false,
      currentUser,
      updater_id: null,
      status: STATUS.DONE,
      hospitalId,
      updaterName
    };

  const fieldData = fields.get(patientId)?.get(fieldName); // 환자와 필드의 상태 가져오기

  // fieldData가 없으면 false 반환
  if (!fieldData)
    return {
      disabled: false,
      currentUser,
      updater_id: null,
      status: STATUS.DONE,
      hospitalId,
      updaterName
    };
  const { status, updater_id, updater_name } = fieldData;

  // status가 'EDIT'이면 기본적으로 true
  if (status === STATUS.EDIT) {
    // updater_id와 updateEx가 같으면 false
    return {
      disabled: updater_id !== currentUser, // 본인이 아니면 true
      updater_id,
      currentUser,
      status,
      hospitalId,
      updaterName: updater_name
    }; // 그 외의 경우 true
  }

  // status가 'EDIT'이 아니면 false
  return {
    disabled: false,
    currentUser,
    updater_id,
    status,
    hospitalId,
    updaterName
  };
};
