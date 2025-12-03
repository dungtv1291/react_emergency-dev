import { Button } from '@/components/ui/button';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { EyeIcon, EyeOffIcon } from 'lucide-react';
import React from 'react';
import { UseFormReturn } from 'react-hook-form';
import { SignUpRequestSchema } from '../../../schema/signup-form-schema';
import { cn } from '@/lib/utils';

interface SignupPasswordFormProps {
  form: UseFormReturn<SignUpRequestSchema>;
  name: 'password' | 'confirmPassword';
  label?: string;
  placeholder?: string;
  inputProps?: React.InputHTMLAttributes<HTMLInputElement>;
}

export const SignupFormPasswordField = ({
  form,
  name,
  label = '비밀번호',
  placeholder = '대문자 포함 영문, 숫자, 특수문자 8자리',
  inputProps = {}
}: SignupPasswordFormProps) => {
  const [showPassword, setShowPassword] = React.useState(false);
  const isPending = form.formState.isSubmitting;
  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem className='mt-0'>
          <FormLabel
            className={cn('ml-1 transition-colors', form.getFieldState(name).error && 'text-red-600')}
          >{label}</FormLabel>
          <FormControl>
            <div className='relative'>
              <Input
                placeholder={placeholder}
                type={showPassword ? 'text' : 'password'}
                disabled={isPending}
                {...field}
                {...inputProps}
              />
              <Button
                type='button'
                variant='ghost'
                size='sm'
                className='absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent'
                onClick={() => setShowPassword((prev) => !prev)}
                disabled={isPending}>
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
          <FormMessage />
        </FormItem>
      )}
    />
  );
};
