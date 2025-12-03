import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { UseFormReturn } from 'react-hook-form';
import { SignUpRequestSchema } from '../../../schema/signup-form-schema';
import { cn } from '@/lib/utils';

interface SignupFormMemberNameFieldProps {
  form: UseFormReturn<SignUpRequestSchema>;
  name: 'memberName';
}
export const SignupFormMemberNameField = ({
  form,
  name
}: SignupFormMemberNameFieldProps) => {
  const isPending = form.formState.isSubmitting;
  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem className='space-y-0' >
          <FormLabel
            className={cn('ml-1 transition-colors', form.getFieldState(name).error && 'text-red-600')}
          >이름</FormLabel>
          <FormControl>
            <Input autoComplete='off' disabled={isPending} {...field} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};
