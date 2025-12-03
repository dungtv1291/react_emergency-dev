import { Button } from '@/components/ui/button';

import {
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormControl
} from '@/components/ui/form';
import { cn } from '@/lib/utils';
import { SignUpRequestSchema } from '@/pages/auth/schema/signup-form-schema';
import { LoaderCircle } from 'lucide-react';
import { UseFormReturn } from 'react-hook-form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface SignupFormMainDepartmentSelectionFieldProps {
  form: UseFormReturn<SignUpRequestSchema>;
  isLoading: boolean;
  isError: boolean;
  refetch: () => void;
  label?: string;
}
export const SignupFormOccupationSelectionField = ({
  form,
  isLoading,
  isError,
  refetch,
  label = '직종',
}: SignupFormMainDepartmentSelectionFieldProps) => {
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

    const datademo = [
      {
        id: '1',
        name: '의사'
      },
      {
        id: '2',
        name: '간호사'
      },
      {
        id: '3',
        name: '간호사'
      },
    ]
  return (
    <FormField
      control={form.control}
      name='mainDeptId'
      render={({ field, formState }) => {
        console.log('field', field);
        return (
          <FormItem>
            <FormLabel
              className={cn(formState.errors.mainDeptId && 'text-red-600')}>
              {label}
            </FormLabel>
            <Select
             >
              <FormControl>
                <SelectTrigger
                  className='w-full
                 dark:bg-[#252526] dark:shadow-[inset_0px_2px_3px_#00000050, 0px_0px_2px_#FFFFFF29]
                h-9 '>
                  <SelectValue placeholder='직종 선택' />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                {datademo.map((item) => (
                  <SelectItem key={item.id} value={item.id}>
                    {item.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FormMessage
              className={cn(formState.errors.mainDeptId && 'text-red-600')}
            />
          </FormItem>
        );
      }}
    />
  );
};
