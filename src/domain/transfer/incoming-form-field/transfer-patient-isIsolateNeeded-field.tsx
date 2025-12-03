import { FormLabel } from '@/components/ui/form';
import { cn } from '@/lib/utils';
import { HTMLAttributes } from 'react';
import { Control, FieldValues } from 'react-hook-form';
import { _InputTransferRequestPatientSchema } from '../schema/transfer-request-patient-form-schema';
import { TransferIncomingPatientFormSchema } from '../schema/transfer-incoming-patient-form-schema';
import { TransferPatientCommSwitch } from './transfer-patient-comm-switch';

interface TransferPatientIsIsolateNeededFieldProps<
  T extends FieldValues = TransferIncomingPatientFormSchema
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
      <div className='flex flex-col gap-3 [&_span]:dark:text-[#969696] w-full'>
        <div className='flex gap-4 items-center justify-between'>
          <TransferPatientCommSwitch
            disabled={disabled}
            control={control}
            name='isolationContact'
            label='접촉'
            className='[&_label]:w-fit'
          />
          <TransferPatientCommSwitch
            disabled={disabled}
            control={control}
            name='isolationDroplet'
            label='비말'
            className='[&_label]:w-fit'
          />
          <TransferPatientCommSwitch
            disabled={disabled}
            control={control}
            name='isolationCre'
            label='CRE'
            className='[&_label]:w-fit'
          />
          <TransferPatientCommSwitch
            disabled={disabled}
            control={control}
            name='isolationEtc'
            label='기타'
            className='[&_label]:w-fit'
          />
        </div>
      </div>
    </div>
  );
};
