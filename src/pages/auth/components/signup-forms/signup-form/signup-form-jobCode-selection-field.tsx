import { Button } from '@/components/ui/button';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import { Select, SelectItem, SelectContent, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ResponseGlobalCommListSchema } from '@/global-schema/global-comm-list/globalcomm-list-schema';
import { cn } from '@/lib/utils';
import { SignUpRequestSchema } from '@/pages/auth/schema/signup-form-schema';
import { LoaderCircle } from 'lucide-react';
import { UseFormReturn } from 'react-hook-form';

interface SignupFormJobCodeSelectionFieldProps {
  form: UseFormReturn<SignUpRequestSchema>;
  name: 'jobCode';
  isLoading: boolean;
  jobList: ResponseGlobalCommListSchema;
  isError: boolean;
  refetch: () => void;
  label?: string;
}
export const SignupFormJobCodeSelectionField = ({
  form,
  name,
  isLoading,
  jobList,
  isError,
  refetch,
  label = '직종'
}: SignupFormJobCodeSelectionFieldProps) => {
  if (isLoading)
    return (
      <div className='flex justify-center items-center'>
        <LoaderCircle className='h-4 w-4 animate-spin' />
      </div>
    );
  if (isError)
    return (
      <div className='flex justify-center items-center'>
        <Button onClick={refetch}>다시 시도</Button>
      </div>
    );
  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field, formState }) => {
        return (
          <FormItem>
            <FormLabel
              className={cn(formState.errors.jobCode && 'text-red-600')}>
              {label}
            </FormLabel>
            <Select
                onOpenChange={() => {}}
                onValueChange={field.onChange}
                value={field.value}>
                <FormControl>
                  <SelectTrigger
                    className={cn(
                     'dark:bg-[#2e2e2f] dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_3px_#FFFFFF14]',
                    'dark:data-[state=open]:border-stone-50',
                    'select-trigger' /* 클랙스추가 */,
                    'w-full h-9',
                    'dark:text-[#969696]',
                    'dark:data-[placeholder]:text-muted-foreground dark:text-gray-300',
                    )}>
                    <SelectValue
                      placeholder={'직종 선택'}
                    />
                  </SelectTrigger>
                </FormControl>

                <SelectContent>
                  {jobList.map((jobs) => (
                    <SelectItem key={jobs.id} value={jobs.id.toString()}>
                      {jobs.detailCodeName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            <FormMessage
              className={cn(formState.errors.jobCode && 'text-red-600')}
            />
          </FormItem>
        );
      }}
    />
  );
};
