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
import { TransferIncomingPatientFormSchema } from '../schema/transfer-incoming-patient-form-schema';
interface TransferPatientCommSwitchProps {
  control: Control<TransferIncomingPatientFormSchema>;
  name: Extract<
    Path<TransferIncomingPatientFormSchema>,
    | 'isolationNeeded'
    | 'isolationContact'
    | 'isolationDroplet'
    | 'isolationCre'
    | 'isolationEtc'
  >;
  label?: string;
  disabled?: boolean;
}

export const TransferPatientCommSwitch = ({
  control,
  name,
  label,
  disabled = true,
  className,
  ...props
}: TransferPatientCommSwitchProps & HTMLAttributes<HTMLDivElement>) => {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => {
        return (
          <FormItem className={cn(className)} {...props}>
            <div className='flex items-center gap-1'>
              <FormLabel
                className={`${label ? 'dark:text-white' : 'hidden'} w-20 mr-1 font-normal`}>
                {label}
              </FormLabel>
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
  );
};
