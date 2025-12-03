import { Button } from '@/components/ui/button';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { EyeIcon, EyeOffIcon } from 'lucide-react';
import React from 'react';
import { UseFormReturn } from 'react-hook-form';
import { PasswordResetFormSchema } from '../../schema/password-reset-schema';

interface ResetPasswordFieldProps {
  form: UseFormReturn<PasswordResetFormSchema>;
  name: 'password' | 'confirmPassword';
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  inputProps?: React.InputHTMLAttributes<HTMLInputElement>;
}
export const ResetPasswordField = ({
  form,
  name,
  label = '비밀번호',
  placeholder = '8자리이상',
  disabled = false,
  inputProps = {},
}: ResetPasswordFieldProps) => {
  const [showPassword, setShowPassword] = React.useState(false);
  const isPending = form.formState.isSubmitting;
  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem className='relative'>
          <FormLabel
            className={cn(
              'ml-1 transition-colors',
              form.getFieldState(name).error && 'text-red-600'
            )}>
            {label}
          </FormLabel>
          <FormControl>
            <div className='relative'>
              <Input
                {...field}
                disabled={disabled || isPending}
                placeholder={placeholder}
                className='bg-[#2e2e2f] shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#ffffff14] text-white placeholder:text-sm phone-input'
                type={showPassword ? 'text' : 'password'}
                onChange={(e) => {
                  field.onChange(e);
                  form.setValue('certifyCode', false);
                }}
                {...inputProps}
              />
              <Button
                type='button'
                variant='ghost'
                size='sm'
                className='absolute right-0 top-0 h-full hover:bg-transparent p-3'
                onClick={() => setShowPassword((prev) => !prev)}
                disabled={disabled || isPending}>
                {showPassword ? (
                  <EyeIcon aria-hidden='true' />
                ) : (
                  <EyeOffIcon className='text-[#777777]' aria-hidden='true' />
                )}
                <span className='sr-only'>
                  {showPassword ? 'Hide password' : 'Show password'}
                </span>
              </Button>
            </div>
          </FormControl>
          <FormMessage className='text-xs text-red-600 ml-1' />
        </FormItem>
      )}
    />
  );
};
