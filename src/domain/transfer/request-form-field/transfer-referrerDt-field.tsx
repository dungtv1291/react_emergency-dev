import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { HTMLAttributes } from 'react';
import { Control, FieldValues } from 'react-hook-form';
import { _InputTransferRequestPatientSchema } from '../schema/transfer-request-patient-form-schema';

interface TransferReferrerDtFieldProps<
  T extends FieldValues = _InputTransferRequestPatientSchema
> {
  control: Control<T>;
  disabled?: boolean;
}

export const TransferReferrerDtField = ({
  control,
  className,
  disabled = true,
  ...props
}: TransferReferrerDtFieldProps & HTMLAttributes<HTMLDivElement>) => {
  return (
    <div className={cn('grid grid-cols-2', className)} {...props}>
      <FormField
        name={'patientInfo.referrerDt.date'}
        control={control}
        render={({ field }) => (
          <FormItem className='flex items-center gap-2 space-y-0'>
            <FormLabel className='whitespace-nowrap w-20 dark:text-gray-300'>날짜</FormLabel>
            <FormControl>
              <Input
                {...field}
                disabled={disabled}
                className='pointer-events-none outline-none border-none dark:text-gray-300 text-sm font-bold disabled:opacity-100 bg-transparent'
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        name={'patientInfo.referrerDt.time'}
        control={control}
        render={({ field }) => (
          <FormItem className='flex items-center justify-start gap-2 space-y-0 '>
            <FormLabel className='whitespace-nowrap w-20 dark:text-gray-300'>시간</FormLabel>
            <FormControl>
              <Input
                {...field}
                disabled={disabled}
                className='pointer-events-none outline-none border-none dark:text-gray-300 font-bold text-sm bg-transparent disabled:opacity-100'
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
};
