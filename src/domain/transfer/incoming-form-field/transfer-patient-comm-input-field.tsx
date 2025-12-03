import {
  FormControl,
  FormField,
  FormItem,
  FormLabel
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { HTMLAttributes } from 'react';
import { Control, FieldValues, Path } from 'react-hook-form';
import { TransferIncomingPatientFormSchema } from '../schema/transfer-incoming-patient-form-schema';

interface TransferPatientCommInputFieldProps<
  T extends FieldValues = TransferIncomingPatientFormSchema
> {
  control: Control<T>;
  disabled?: boolean;
  name: Extract<
    Path<T>,
    | 'symptoms' // 증상
    | 'diagnosis' //진단
    | 'departmentName' // 진료과
    | 'requestHospitalName' //의뢰자
    | 'severityCodeName' //중증도
    | 'vitalSigns' //활력징후
    | 'consciousnessCodeName' //의식상태
  >;
  label: string;
  placeholder?: string;
}

export const TransferPatientCommInputField = ({
  control,
  disabled = true,
  name,
  label,
  placeholder,
  className,
  ...props
}: TransferPatientCommInputFieldProps & HTMLAttributes<HTMLDivElement>) => {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem
          className={cn('flex items-center space-y-0', className)}
          {...props}>
          <FormLabel className='whitespace-nowrap w-20 dark:text-gray-300'>{label}</FormLabel>
          <FormControl>
            <Input
              {...field}
              disabled={disabled}
              placeholder={placeholder}
              className=' outline-none border-none dark:text-gray-300 text-sm font-bold disabled:opacity-100 bg-transparent'
            />
          </FormControl>
        </FormItem>
      )}
    />
  );
};
