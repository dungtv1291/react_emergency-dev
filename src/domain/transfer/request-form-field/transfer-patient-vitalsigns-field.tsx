import { FormLabel } from '@/components/ui/form';
import { FormInputField } from '@/domain/patient/form/re-use/form-global-input';
import { cn } from '@/lib/utils';
import { HTMLAttributes } from 'react';
import { Control } from 'react-hook-form';
import { _InputTransferRequestPatientSchema } from '../schema/transfer-request-patient-form-schema';

interface TransferPatientVitalSignsFieldProps
  extends HTMLAttributes<HTMLDivElement> {
  control: Control<_InputTransferRequestPatientSchema>;
  disabled?: boolean;
}

export const TransferPatientVitalSignsField = ({
  control,
  className,
  disabled,
  ...props
}: TransferPatientVitalSignsFieldProps) => {
  return (
    <div className={cn('flex mt-3', className)} {...props}>
      <FormLabel className='w-16 mr-1.5 mt-1 dark:text-gray-300'>
        활력징후
      </FormLabel>
      <div className='flex-1 flex flex-col gap-3 [&_span]:dark:text-[#BBBBBB] '>
        <div className='flex [&_div]:flex [&_div]:gap-x-2 [&_div]:items-center gap-x-2'>
          <div>
            <FormInputField
              control={control}
              name='patientInfo.vitalSigns.sys'
              placeholder='수축기'
              className='w-[90px]'
              disabled={disabled}
            />
            <span>/</span>
          </div>
          <div>
            <FormInputField
              control={control}
              name='patientInfo.vitalSigns.dia'
              placeholder='이완기'
              className='w-[90px]'
              disabled={disabled}
            />
            <span>mmHg</span>
          </div>
          <div>
            <FormInputField
              control={control}
              disabled={disabled}
              name='patientInfo.vitalSigns.heartRate'
              placeholder='맥박'
              className='w-[90px]'
            />
            <span>bpm</span>
          </div>
        </div>
        <div className='flex [&_div]:flex [&_div]:gap-x-2 [&_div]:items-center gap-x-2'>
          <div>
            <FormInputField
              disabled={disabled}
              control={control}
              name='patientInfo.vitalSigns.breathRate'
              placeholder='호흡수'
              className='w-[90px]'
            />
            <span>회</span>
          </div>
          <div>
            <FormInputField
              control={control}
              disabled={disabled}
              name='patientInfo.vitalSigns.oxygen'
              placeholder='산소포화도'
              className='w-[90px]'
            />
            <span>%</span>
          </div>
          <div>
            <FormInputField
              control={control}
              disabled={disabled}
              name='patientInfo.vitalSigns.temperature'
              placeholder='체온'
              className='w-[90px]'
            />
            <span>℃</span>
          </div>
        </div>
        <div className='flex [&_div]:flex [&_div]:gap-x-2 [&_div]:items-center'>
          <div>
            <FormInputField
              control={control}
              disabled={disabled}
              name='patientInfo.vitalSigns.glucose'
              placeholder='혈당'
              className='w-[90px]'
            />
            <span>mg/dL</span>
          </div>
        </div>
      </div>
    </div>
  );
};
