import { useFormContext } from 'react-hook-form';
import { _InputTransferRequestPatientSchema } from '../schema/transfer-request-patient-form-schema';

export const TransferPatientConfirmedHospitalDisplayField = () => {
  const { watch } = useFormContext<_InputTransferRequestPatientSchema>();
  const confirmedHospitalId = watch('confirmHospitalId');

  if (!confirmedHospitalId?.hospitalId) return null;
  return (
    <div className='flex items-center gap-2 mb-1.5'>
      <span className='text-sm dark:text-gray-300'>전원확정병원</span>{' '}
      <h5 className='text-base'>{confirmedHospitalId.hospitalName}</h5>
    </div>
  );
};
