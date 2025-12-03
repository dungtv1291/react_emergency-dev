import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { ResponseGlobalDepartmentListSchema } from '@/global-schema/global-comm-list/global-department-scheam';
import { cn } from '@/lib/utils';
import { HTMLAttributes } from 'react';
import { Control } from 'react-hook-form';
import { _InputTransferRequestPatientSchema } from '../schema/transfer-request-patient-form-schema';

interface TransferPatientDepartmentSelectFieldProps {
  control: Control<_InputTransferRequestPatientSchema>;
  label?: string | React.ReactNode;
  options: ResponseGlobalDepartmentListSchema;
  disabled?: boolean;
}

export const TransferPatientDepartmentSelectField = ({
  control,
  label,
  options,
  className,
  disabled,
  ...props
}: TransferPatientDepartmentSelectFieldProps &
  HTMLAttributes<HTMLDivElement>) => {
  return (
    <FormField
      control={control}
      name='patientInfo.departmentId'
      render={({ field }) => {
        return (
          <FormItem
            className={cn(
              'w-full flex items-center justify-between gap-3',
              className
            )}
            {...props}>
            <div className='flex items-center w-full gap-3'>
              <FormLabel
                className={`${label ? '' : 'hidden'} w-20 dark:text-gray-300`}>
                {label}
              </FormLabel>
              <Select
                value={field.value}
                onValueChange={field.onChange}
                disabled={disabled}>
                <FormControl>
                  <SelectTrigger className='dark:bg-[#252526] dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] dark:text-gray-300'>
                    <SelectValue placeholder='진료과를 선택해주세요' />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {options.map((option) => (
                    <SelectItem
                      key={option.departmentId}
                      value={option.departmentId}>
                      {option.departmentName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <FormMessage />
          </FormItem>
        );
      }}
    />
  );
};
