import {
  FormControl,
  FormField,
  FormItem,
  FormLabel
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { HTMLAttributes } from 'react';
import { Control, FieldValues } from 'react-hook-form';
import { TransferIncomingPatientFormSchema } from '../schema/transfer-incoming-patient-form-schema';
interface TransferPatientInfoFieldProps<
  T extends FieldValues = TransferIncomingPatientFormSchema
> {
  control: Control<T>;
  disabled?: boolean;
  label?: string;
  placeholder?: string;
}
export const TransferPatientInfoField = ({
  control,
  disabled = true,
  label,
  placeholder,
  className,
  ...props
}: TransferPatientInfoFieldProps & HTMLAttributes<HTMLDivElement>) => {
  return (
    <FormField
      control={control}
      name={'patientInfo'}
      render={({ field }) => {
        const { name, age, genderCodeNm } = field.value as {
          name: string;
          age: string;
          genderCodeNm: string;
        };
        return (
          <FormItem
            className={cn(
              'flex w-full items-center space-y-0 pb-4',
              'dark:border-b-[#706f6f] ',

              className
            )}
            {...props}>
            <FormLabel
              className={`${label ? 'dark:text-gray-300 whitespace-nowrap' : 'hidden'} w-20 mr-1`}>
              {label}
            </FormLabel>
            <FormControl>
              <Input
                {...field}
                disabled={disabled}
                className={cn(
                  'bg-transparent disabled:opacity-100',
                  'dark:text-gray-300 font-bold',
                  disabled ? 'pointer-events-none outline-none border-none' : ''
                )}
                value={`${name ?? ''}${age?.length > 0 || genderCodeNm?.length > 0 ? ` \n(${[age?.trim() && `${age.trim()}세`, genderCodeNm?.trim()].filter(Boolean).join(', ')})` : ''}`}
                placeholder={placeholder}
              />
            </FormControl>
          </FormItem>
        );
      }}
    />
  );
};
