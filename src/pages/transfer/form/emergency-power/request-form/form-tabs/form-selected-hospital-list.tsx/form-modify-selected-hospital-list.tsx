import { _InputTransferRequestPatientSchema } from '@/domain/transfer/schema/transfer-request-patient-form-schema';
import { cn } from '@/lib/utils';
import { getHospitalCategoryColor } from '@/pages/transfer/utils/hospital-category-color';
import { getTransferRequestDataTableSubRowResponseStatusColor } from '@/pages/transfer/utils/status-color';
import React from 'react';
import { useFormContext } from 'react-hook-form';

export const FormModifySelectedHospitalList = () => {
  const { getValues, setValue } =
    useFormContext<_InputTransferRequestPatientSchema>();
  // watch('responseHospitalList')로 바꿀 수도 있음
  const responsesHospitalList = getValues('responsesHospitalList');
  const cancelStatus = getValues('cancelStatus');
  const confirmedHospitalId = getValues('confirmHospitalId');

  const [isEmptyConfirmedHospitalId, setIsEmptyConfirmedHospitalId] =
    React.useState(false);

  React.useEffect(() => {
    if (cancelStatus) return setIsEmptyConfirmedHospitalId(cancelStatus);
    // 확정된 병원이 없을 경우 클릭 불가능
    const isEmpty = Boolean(
      confirmedHospitalId?.hospitalId && confirmedHospitalId?.hospitalName
    );
    setIsEmptyConfirmedHospitalId(isEmpty);
  }, []);
  return (
    <div className='mt-1'>
      <h4 className='font-bold text-sm ml-1 dark:text-gray-300'>선택한 병원</h4>
      <div
        className={cn(
          'flex flex-col items-start gap-2',
          'whitespace-nowrap',
          'text-sm',
          'dark:bg-[#252526] dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] rounded-md',
          'h-32',
          'overflow-y-auto',
          'mt-3',
          'p-2'
        )}>
        {responsesHospitalList?.map((hospital) => (
          <div
            key={hospital.responseHospitalId}
            className='flex justify-between items-center w-full leading-none'>
            <span className='flex items-center whitespace-nowrap gap-2 outline outline-1 outline-[#444444] opacity-100 rounded-2xl p-2 pl-7 pr-3 relative dark:text-gray-300 leading-none'>
              {hospital.responseHospitalName}
              {/* getHospitalCategoryColor style 추가 */}
              <div
                className={cn(
                  'absolute',
                  'left-3 top-1/2 -translate-y-1/2',
                  'w-[10px] h-[10px]',
                  'rounded-sm'
                )}
                style={{
                  backgroundColor: getHospitalCategoryColor(
                    hospital.responseHospitalTypeCodeId
                  )
                }}
              />
              {/* 상태 텍스트가 있을 때만 뱃지 출력 */}
              {hospital.responseStatusCodeName && (
                <span
                  className={cn(
                    'rounded-sm',
                    'bg-opacity-20',
                    'px-2 py-[2px]',
                    'text-xs font-bold',
                    getTransferRequestDataTableSubRowResponseStatusColor(
                      hospital.responseStatusCodeName
                    )
                  )}>
                  {hospital.responseStatusCodeName}
                </span>
              )}
              {/* <div className='w-3 h-3 bg-[#474747] hover:bg-[#888888] rounded-full flex items-center justify-center cursor-pointer'>
                <X size={10} className='text-[#F0F0F0]' />
              </div> */}
            </span>

            {hospital.responseStatusCodeName === '수용가능' && (
              <span
                className={cn(
                  'cursor-pointer leading-none px-2 py-2 rounded-md',
                  confirmedHospitalId?.hospitalId ===
                    hospital.responseHospitalId
                    ? 'bg-[#C10000] font-bold border border-[#C10000]'
                    : 'dark:text-[#969696] border border-[#777777]',
                  isEmptyConfirmedHospitalId && 'pointer-events-none'
                )}
                role='button'
                onClick={() => {
                  if (
                    confirmedHospitalId?.hospitalId ===
                    hospital.responseHospitalId
                  ) {
                    // If already selected, unselect it (clear the value)
                    setValue('confirmHospitalId', {
                      hospitalId: undefined,
                      hospitalName: undefined
                    });
                  } else {
                    // If not selected, select it
                    setValue('confirmHospitalId', {
                      hospitalId: hospital.responseHospitalId,
                      hospitalName: hospital.responseHospitalName
                    });
                  }
                }}>
                {confirmedHospitalId?.hospitalId === hospital.responseHospitalId
                  ? '확정'
                  : '확정'}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
