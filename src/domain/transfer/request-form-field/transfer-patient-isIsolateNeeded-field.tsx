import { FormLabel } from '@/components/ui/form';
import { cn } from '@/lib/utils';
import { HTMLAttributes } from 'react';
import { Control, FieldValues } from 'react-hook-form';
import { _InputTransferRequestPatientSchema } from '../schema/transfer-request-patient-form-schema';
import { TransferPatientSwitchField } from './transfer-patient-switch-field';

interface TransferPatientIsIsolateNeededFieldProps<
  T extends FieldValues = _InputTransferRequestPatientSchema
> extends HTMLAttributes<HTMLDivElement> {
  control: Control<T>;
  disabled?: boolean;
  label?: string;
}

export const TransferPatientIsIsolateNeededField = ({
  control,
  className,
  disabled,
  label,
  ...props
}: TransferPatientIsIsolateNeededFieldProps) => {
  return (
    <div className={cn('flex items-center', className)} {...props}>
      <FormLabel className='w-16 dark:text-gray-300'>{label}</FormLabel>
      <div className='flex flex-col gap-3 [&_span]:dark:text-[#969696] pl-2'>
        <div className='flex gap-x-4 items-center'>
          <TransferPatientSwitchField
            disabled={disabled}
            control={control}
            name='patientInfo.isolationContact'
            label='접촉'
            className='[&_label]:w-fit'
          />
          <TransferPatientSwitchField
            disabled={disabled}
            control={control}
            name='patientInfo.isolationDroplet'
            label='비말'
            className='[&_label]:w-fit'
          />
          <TransferPatientSwitchField
            disabled={disabled}
            control={control}
            name='patientInfo.isolationCre'
            label='CRE'
            className='[&_label]:w-fit'
          />
          <TransferPatientSwitchField
            disabled={disabled}
            control={control}
            name='patientInfo.isolationEtc'
            label='기타'
            className='[&_label]:w-fit'
          />
        </div>
      </div>
    </div>
  );
};
