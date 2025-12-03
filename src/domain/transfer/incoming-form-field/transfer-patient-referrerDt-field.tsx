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
import { TransferIncomingPatientFormSchema } from '../schema/transfer-incoming-patient-form-schema';

interface TransferPatientReferrerDtFieldProps<
  T extends FieldValues = TransferIncomingPatientFormSchema
> {
  control: Control<T>;
  disabled?: boolean;
  dateLabel: string;
  timeLabel: string;
}

export const TransferPatientReferrerDtField = ({
  control,
  disabled = true,
  className,
  dateLabel,
  timeLabel,
  ...props
}: TransferPatientReferrerDtFieldProps & HTMLAttributes<HTMLDivElement>) => {
  return (
    <div className={cn('grid grid-cols-2 py-1 ', className)} {...props}>
      <FormField
        name={'referrerDt.date'}
        control={control}
        render={({ field }) => (
          <FormItem className='flex items-center space-y-0'>
            <FormLabel className='whitespace-nowrap w-20 dark:text-gray-300'>
              {dateLabel}
            </FormLabel>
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
        name={'referrerDt.time'}
        control={control}
        render={({ field }) => (
          <FormItem className='flex items-center justify-start space-y-0 gap-2'>
            <FormLabel className='whitespace-nowrap w-20 dark:text-gray-300'>
              {timeLabel}
            </FormLabel>
            <FormControl>
              <Input
                {...field}
                disabled={disabled}
                className='pointer-events-none outline-none border-none dark:text-gray-300 font-bold text-sm bg-transparent disabled:opacity-100 pl-0'
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
};
