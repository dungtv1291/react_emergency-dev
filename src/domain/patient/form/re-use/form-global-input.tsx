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
import { FieldValues } from 'react-hook-form';
import { FormInputFieldProps } from '../../types/form-types';

export const FormInputField = <T extends FieldValues>({
  control,
  name,
  label,
  disabled,
  className,
  placeholder,

  onFocus,
  onBlur,
  Icon,
  ...props
}: FormInputFieldProps<T> & HTMLAttributes<HTMLInputElement>) => {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        //input grid , padding 사용해서 동일하게 적용

        <FormItem className={cn('space-y-0 p-0', className)} {...props}>
          <FormLabel className={`${label ? '' : 'hidden'} dark:text-gray-300`}>
            {label}
          </FormLabel>
          {/* input 값 동일하게 적용하는곳 */}
          <FormControl>
            <Input
              {...field}
              disabled={disabled}
              onFocus={onFocus}
              className={cn(
                'dark:bg-[#252526] dark:shadow-[inset_0px_2px_3px_#00000050,0px_0px_2px_#FFFFFF29]',
                'h-8',
                'dark:data-[placeholder]:text-muted-foreground dark:text-gray-300',
                disabled ? 'pointer-events-none outline-none border-none' : ''
              )}
              value={field.value}
              placeholder={placeholder}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};
