import { _InputTransferRequestPatientSchema } from '@/domain/transfer/schema/transfer-request-patient-form-schema';
import { cn } from '@/lib/utils';
import { getHospitalCategoryColor } from '@/pages/transfer/utils/hospital-category-color';
import { X } from 'lucide-react';
import { useFieldArray, useFormContext } from 'react-hook-form';

export const FormRegisterSelectedHospitalList = () => {
  const { control, watch, formState } =
    useFormContext<_InputTransferRequestPatientSchema>();
  const hospitals = watch('hospitalList').sort((a, b) => {
    const valueA = Number(a?.hospitalTypeCodeId || 0);
    const valueB = Number(b?.hospitalTypeCodeId || 0);
    return valueA - valueB;
  });
  const { remove } = useFieldArray({
    control,
    name: 'hospitalList'
  });
  const error = formState.errors.hospitalList;
  return (
    <div className='mt-1'>
      <div className='flex items-center gap-2'>
        <h4 className='font-bold text-sm ml-1 dark:text-gray-300'>
          선택한 병원
        </h4>
        {error && (
          <p className='text-red-500 text-sm ml-1 text-end'>{error.message}</p>
        )}
      </div>
      <div
        className={cn(
          'flex flex-col items-start gap-2',
          'whitespace-nowrap',
          'text-sm',
          'dark:bg-[#252526] dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] rounded-md',
          'h-32',
          'overflow-y-auto',
          'mt-3',
          'p-3'
        )}>
        {hospitals?.map((hospital, index) => (
          <span
            key={hospital.hospitalId}
            className={cn(
              'flex items-center gap-2',
              'outline outline-1 outline-[#696969] rounded-2xl',
              'relative',
              'py-1 pl-7 pr-3'
            )}>
            {/* getHospitalCategoryColor style 추가 */}
            <div
              className='absolute w-3 h-3 left-2 top-2 rounded-full'
              style={{
                backgroundColor: getHospitalCategoryColor(
                  hospital.hospitalTypeCodeId
                )
              }}
            />
            <span>{hospital.hospitalName}</span>
            <button
              className='bg-[#777777] rounded-full w-4 h-4'
              onClick={() => remove(index)}>
              <X size={10} className='text-black' />
            </button>
          </span>
        ))}
      </div>
    </div>
  );
};
