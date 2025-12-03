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
import { _InputTransferRequestPatientSchema } from '../schema/transfer-request-patient-form-schema';

interface TransferPatientCommTextareaFieldProps<
  T extends FieldValues = _InputTransferRequestPatientSchema
> {
  control: Control<T>;
  name: Extract<
    Path<T>,
    | `patientInfo.symptoms`
    | `patientInfo.referralReason`
    | `patientInfo.diagnosis`
  >;

  label?: string | React.ReactNode;
  placeholder?: string;
  disabled?: boolean;
}

export const TransferPatientCommTextareaField = ({
  control,
  name,
  label,
  placeholder,
  className,
  disabled,
  ...props
}: TransferPatientCommTextareaFieldProps &
  HTMLAttributes<HTMLInputElement>) => {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field, formState }) => {
        const requiredError = formState.errors.patientInfo?.referralReason;
        const requiredErrorText = requiredError?.message;
        const isRequiredField = field.name === 'patientInfo.referralReason';
        return (
          <FormItem className={className} {...props}>
            <FormLabel
              className={`${label ? 'dark:text-gray-300' : 'hidden'} w-20 mr-1`}>
              {label}
            </FormLabel>
            <FormControl>
              <Textarea
                disabled={disabled}
                placeholder={isRequiredField ? requiredErrorText : placeholder}
                {...field}
                className={cn(
                  'dark:bg-[#252526] dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] resize-none min-h-0 max-h-10 dark:text-gray-300 disabled:opacity-100',
                  requiredError && isRequiredField && 'placeholder:text-red-500'
                )}
              />
            </FormControl>
          </FormItem>
        );
      }}
    />
  );
};
