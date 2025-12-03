import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import { _InputTransferRequestPatientSchema } from '@/domain/transfer/schema/transfer-request-patient-form-schema';
import { cn } from '@/lib/utils';
import { getTransferRequestDataTableSubRowResponseStatusColor } from '@/pages/transfer/utils/status-color';
import { Control, useFormContext } from 'react-hook-form';

interface TransferPatientConfirmedHospitalSelectFieldProps {
  control: Control<_InputTransferRequestPatientSchema>;
  responsesHospitalList: _InputTransferRequestPatientSchema['responsesHospitalList'];
  isEmptyConfirmedHospitalId: boolean;
}

export const TransferPatientConfirmedHospitalSelectField = ({
  control,
  responsesHospitalList,
  isEmptyConfirmedHospitalId
}: TransferPatientConfirmedHospitalSelectFieldProps) => {
  const { setValue, watch } =
    useFormContext<_InputTransferRequestPatientSchema>();
  const confirmedHospitalId = watch('confirmHospitalId');

  const handleHospitalSelect = (hospital: {
    responseHospitalId: string;
    responseHospitalName: string;
  }) => {
    const currentConfirmedHospital = watch('confirmHospitalId');

    if (currentConfirmedHospital?.hospitalId === hospital.responseHospitalId) {
      // If already selected, unselect it (set to undefined or initial empty state)
      setValue('confirmHospitalId', undefined); // Or match the initial default value structure if needed
    } else {
      // If not selected, select it
      setValue(
        'confirmHospitalId',
        {
          hospitalId: hospital.responseHospitalId,
          hospitalName: hospital.responseHospitalName
        },
        { shouldDirty: true } // Keep shouldDirty for selection
      );
    }
  };

  return (
    <FormField
      control={control}
      name='confirmHospitalId' // Ensure this matches the field name in the form schema
      render={(
        { field } // field prop is available but we manually use setValue here
      ) => (
        <FormItem className='mt-1'>
          <FormLabel>확정 병원 선택</FormLabel>
          <FormControl {...field}>
            <div
              className={cn(
                'flex flex-col items-start gap-2',
                'whitespace-nowrap',
                'text-sm',
                'dark:bg-[#252526] dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] rounded-md',
                'h-32',
                'overflow-y-auto',
                'mt-1', // Adjusted margin from original
                'p-3'
              )}>
              {responsesHospitalList?.map((hospital) => (
                <div
                  key={hospital.responseHospitalId}
                  className='flex justify-between items-center w-full'>
                  <span>
                    {hospital.responseHospitalName}{' '}
                    <span
                      className={cn(
                        'rounded-sm',
                        getTransferRequestDataTableSubRowResponseStatusColor(
                          hospital.responseStatusCodeName
                        )
                      )}>
                      {hospital.responseStatusCodeName}
                    </span>
                  </span>

                  {hospital.responseStatusCodeName === '수용가능' && (
                    <span
                      className={cn(
                        'cursor-pointer',
                        // Use watched value for UI update
                        confirmedHospitalId?.hospitalId ===
                          hospital.responseHospitalId
                          ? 'bg-red-700 px-2 py-1 rounded dark:text-gray-300' // Style for selected
                          : 'dark:text-gray-300 px-2 py-1 rounded-md border border-gray-400 hover:bg-[#303030]', // Style for selectable
                        isEmptyConfirmedHospitalId &&
                        'pointer-events-none opacity-50' // Style for disabled
                      )}
                      role='button'
                      onClick={() => handleHospitalSelect(hospital)}
                      aria-pressed={
                        confirmedHospitalId?.hospitalId ===
                        hospital.responseHospitalId
                      }>
                      {confirmedHospitalId?.hospitalId ===
                        hospital.responseHospitalId
                        ? '확정'
                        : '확정가능'}
                    </span>
                  )}
                </div>
              ))}
              {(!responsesHospitalList ||
                responsesHospitalList.length === 0) && (
                  <p className='text-gray-400 text-xs'>
                    응답 온 병원이 없습니다.
                  </p>
                )}
            </div>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};
