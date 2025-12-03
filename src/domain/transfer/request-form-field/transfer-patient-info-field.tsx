import { Button } from '@/components/ui/button';
import { transferRequestAvailablePatientQueryOption } from '@/domain/transfer/state/query/options/fetch-transfer-request-available-patient-query-option';
import { GlobalStateConfigType } from '@/global-state/types/global-comm';
import { cn } from '@/lib/utils';
import { useQueryClient } from '@tanstack/react-query';
import { HTMLAttributes } from 'react';
import { Control, FieldValues } from 'react-hook-form';
import { _InputTransferRequestPatientSchema } from '../schema/transfer-request-patient-form-schema';
import { TransferPatientCommInputField } from './transfer-patient-comm-input-field';
import { TransferPatientCommSelectField } from './transfer-patient-comm-select-field';

interface TransferPatientInfoFieldProps<
  T extends FieldValues = _InputTransferRequestPatientSchema
> {
  control: Control<T>;
  globalState: GlobalStateConfigType;

  setIsOpen: (isOpen: boolean) => void;
  isBedPage?: boolean;
  disabled?: boolean;
  transferType?: 'EMERGENCY' | 'GENERAL';
  typeForm?: 'create' | 'edit';
}

export const TransferPatientInfoField = ({
  control,
  globalState,
  className,
  setIsOpen,
  isBedPage,
  disabled,
  transferType,
  typeForm,
  ...props
}: TransferPatientInfoFieldProps & HTMLAttributes<HTMLDivElement>) => {
  const options = globalState.get('gender')?.data ?? [];
  const queryClient = useQueryClient();

  const handlePatientSearch = () => {
    // 환자검색 버튼 클릭 시 전원요청 가능한 환자 조회 api 데이터 초기화 고객 및 팀장님의 요구사항
    queryClient.invalidateQueries({
      queryKey: transferRequestAvailablePatientQueryOption.queryKey
    });
    setIsOpen(true);
  };

  return (
    <div className={cn('flex items-center', className)} {...props}>
      <h5 className='text-sm dark:text-gray-300 text-nowrap w-[70px]'>
        환자 정보
      </h5>

      <div className='flex items-center gap-2 flex-1'>
        <TransferPatientCommInputField
          control={control}
          name='patientInfo.name'
          label='이름'
          placeholder='이름은여섯자'
          className={
            !isBedPage && !(transferType === 'GENERAL' && typeForm === 'create')
              ? '[&_input]:w-full'
              : 'flex-1'
          }
          disabled={disabled}
        />
        {!isBedPage &&
          !(transferType === 'GENERAL' && typeForm === 'create') && (
            <Button
              disabled={disabled}
              className='bg-[#444444] dark:text-gray-200 h-9 hover:bg-[#5f5f5f]'
              type='button'
              onClick={handlePatientSearch}>
              환자검색
            </Button>
          )}
        <TransferPatientCommInputField
          control={control}
          name='patientInfo.age'
          label='나이'
          placeholder='나이'
          className={`[&_input]:w-16 ${disabled && 'pointer-events-none'}`}
        />
        <TransferPatientCommSelectField
          control={control}
          disabled={disabled}
          name='patientInfo.genderCodeId'
          options={options}
          label='성별'
          placeholder='성별'
          className='[&_button]:justify-center [&_button]:gap-1 space-y-0 [&_button]:disabled:opacity-100'
        />
      </div>
    </div>
  );
};
