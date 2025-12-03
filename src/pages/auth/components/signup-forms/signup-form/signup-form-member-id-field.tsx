import { Button } from '@/components/ui/button';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useCheckMember } from '@/pages/auth/hooks/use-check-member';
import { Check, LoaderCircle } from 'lucide-react';
import { UseFormReturn } from 'react-hook-form';
import { SignUpRequestSchema } from '../../../schema/signup-form-schema';
import { cn } from '@/lib/utils';

interface SignupFormMemberIdProps {
  form: UseFormReturn<SignUpRequestSchema>;
  name: 'memberID';
}

export const SignupFormMemberIdField = ({
  form,
  name
}: SignupFormMemberIdProps) => {
  const { isFetching, handleCheckMemberId } = useCheckMember({
    form
  });
  const isConfirm = form.watch('confirmMemberId');

  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem
          className='space-y-1'
          onChange={() => {
            form.setValue('confirmMemberId', false);
          }}>
          <FormLabel
            className={cn(
              'ml-1 transition-colors',
              form.getFieldState(name).error && 'text-red-600'
            )}>
            아이디
          </FormLabel>
          <FormControl>
            <div className='flex gap-2 items-center'>
              <Input
                placeholder='6자리이상 영문,숫자 조합'
                disabled={isFetching}
                {...field}
                autoComplete='off'
              />
              <Button
                type='button'
                className={`${isConfirm ? 'bg-green-600 dark:text-white w-[130px] hover:bg-green-700' : 'bg-blue-700 text-white w-[130px] px-4 py-2 hover:bg-blue-800'}`}
                onClick={() => handleCheckMemberId(field.value)}>
                {isFetching && (
                  <LoaderCircle className='mr-2 h-4 w-4 animate-spin' />
                )}
                {!isFetching && isConfirm ? (
                  <span className='flex items-center gap-2'>
                    <Check />
                    사용가능 아이디
                  </span>
                ) : (
                  '중복확인'
                )}
              </Button>
            </div>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};
