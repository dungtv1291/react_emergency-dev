import { _InputTransferRequestPatientSchema } from '@/domain/transfer/schema/transfer-request-patient-form-schema';
import { useFormContext } from 'react-hook-form';
import { FormModifySelectedHospitalList } from './form-modify-selected-hospital-list';
import { FormRegisterSelectedHospitalList } from './form-register-selected-hospital-list';

export const FormSelectedHospitalList = () => {
  const { getValues } = useFormContext<_InputTransferRequestPatientSchema>();

  // watch('transferPatientId')
  const transferPatientId = getValues('transferPatientId'); // 전원요청 수정 모달일 경우
  if (transferPatientId) return <FormModifySelectedHospitalList />;
  return <FormRegisterSelectedHospitalList />;
};
