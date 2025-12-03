import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';
import { HTMLAttributes } from 'react';
import { Control, Path } from 'react-hook-form';
import { _InputTransferRequestPatientSchema } from '../schema/transfer-request-patient-form-schema';

interface TransferPatientIsolationNeededFieldProps
  extends HTMLAttributes<HTMLDivElement> {
  control: Control<_InputTransferRequestPatientSchema>;
  name: Extract<
    Path<_InputTransferRequestPatientSchema>,
    | 'patientInfo.isolationNeeded'
    | 'patientInfo.isolationContact'
    | 'patientInfo.isolationDroplet'
    | 'patientInfo.isolationCre'
    | 'patientInfo.isolationEtc'
  >;
  label?: string;
  disabled?: boolean;
}

export const TransferPatientSwitchField = ({
  control,
  className,
  name,
  label,
  disabled,
  ...props
}: TransferPatientIsolationNeededFieldProps &
  HTMLAttributes<HTMLDivElement>) => {
  return (
    <div className={cn(className)} {...props}>
      <FormField
        control={control}
        name={name}
        render={({ field }) => {
          return (
            <FormItem className={''} {...props}>
              <div className='flex items-center gap-1'>
                {label && (
                  <FormLabel className='dark:text-gray-300'>{label}</FormLabel>
                )}
                <FormControl>
                  <Switch
                    disabled={disabled}
                    className={cn(
                      '[&:has([data-state=checked])>span]:bg-[#C10000]',
                      'data-[state=checked]:bg-[#BBBBBB] disabled:opacity-100'
                    )}
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
                <FormMessage />
              </div>
            </FormItem>
          );
        }}
      />
    </div>
  );
};
