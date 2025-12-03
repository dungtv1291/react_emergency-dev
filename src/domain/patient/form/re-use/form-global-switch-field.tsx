import {
  FormControl,
  FormField,
  FormItem,
  FormLabel
} from '@/components/ui/form';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';
import { SwitchProps } from '@radix-ui/react-switch';
import { HTMLAttributes } from 'react';
import { FieldValues } from 'react-hook-form';
import { FormGlobalSwitchFieldProps } from '../../types/form-types';

const FormGlobalSwitchField = <T extends FieldValues>({
  control,
  label,
  disabled = false,
  name,
  className,
  onCheckedChange,
  ...props
}: FormGlobalSwitchFieldProps<T> &
  HTMLAttributes<HTMLDivElement> &
  SwitchProps) => {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => {
        return (
          /* 격리필요 , cpr,ecmo,기타 텍스트 버튼 정렬 */
          <FormItem
            className={cn('flex items-center space-y-0 gap-2', className)}
            {...props}>
            <FormLabel
              className={`${label ? '' : 'hidden'} dark:text-gray-300`}>
              {label}
            </FormLabel>
            <FormControl>
              <Switch
                {...field}
                className={cn(
                  '[&:has([data-state=checked])>span]:bg-[#C10000]',
                  'data-[state=checked]:bg-[#BBBBBB]',
                  disabled
                    ? 'pointer-events-none outline-none  border-none'
                    : ''
                )}
                disabled={disabled}
                checked={field.value}
                onCheckedChange={onCheckedChange}
              />
            </FormControl>
          </FormItem>
        );
      }}
    />
  );
};

export default FormGlobalSwitchField;
