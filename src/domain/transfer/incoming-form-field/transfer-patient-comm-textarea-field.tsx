import {
  FormControl,
  FormField,
  FormItem,
  FormLabel
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { HTMLAttributes } from 'react';
import { Control, FieldValues, Path } from 'react-hook-form';
import { TransferIncomingPatientFormSchema } from '../schema/transfer-incoming-patient-form-schema';
interface TransferPatientCmmTextareaFieldProps<
  T extends FieldValues = TransferIncomingPatientFormSchema
> {
  control: Control<T>;
  name: Extract<Path<T>, `referralReason`>;
  label: string;
  placeholder: string;
  disabled?: boolean;
}
export const TransferPatientCmmTextareaField = <
  T extends FieldValues = TransferIncomingPatientFormSchema
>({
  control,
  name,
  label,
  placeholder,
  disabled = true,
  className,
  ...props
}: TransferPatientCmmTextareaFieldProps<T> &
  HTMLAttributes<HTMLInputElement>) => {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => {
        return (
          <FormItem className={className} {...props}>
            <FormLabel
              className={`${label ? 'dark:text-gray-300' : 'hidden'} w-20 mr-1`}>
              {label}
            </FormLabel>
            <FormControl>
              <Textarea
                {...field}
                disabled={disabled}
                placeholder={placeholder}
                className={cn(
                  'dark:bg-[#252526] dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] resize-none min-h-0 max-h-10 disabled:opacity-100 dark:text-gray-300'
                )}
              />
            </FormControl>
          </FormItem>
        );
      }}
    />
  );
};
