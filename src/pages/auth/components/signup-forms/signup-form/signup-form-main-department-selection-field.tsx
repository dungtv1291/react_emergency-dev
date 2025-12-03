import { Button } from '@/components/ui/button';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList
} from '@/components/ui/command';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover';
import { ResponseGlobalDepartmentListSchema } from '@/global-schema/global-comm-list/global-department-scheam';
import { cn } from '@/lib/utils';
import { SignUpRequestSchema } from '@/pages/auth/schema/signup-form-schema';
import { Check, ChevronDown, LoaderCircle } from 'lucide-react';
import { UseFormReturn } from 'react-hook-form';

interface SignupFormMainDepartmentSelectionFieldProps {
  form: UseFormReturn<SignUpRequestSchema>;
  name: 'mainDeptId';
  isLoading: boolean;
  departmentList?: ResponseGlobalDepartmentListSchema;
  isError: boolean;
  refetch: () => void;
  label?: string;
}
export const SignupFormMainDepartmentSelectionField = ({
  form,
  name,
  isLoading,
  departmentList,
  isError,
  refetch,
  label = '메인 진료과'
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
  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field, formState }) => {
        return (
          <FormItem>
            <FormLabel
              className={cn(formState.errors.mainDeptId && 'text-red-600')}>
              {label}
            </FormLabel>
            <Popover>
              <PopoverTrigger asChild>
                <FormControl>
                  <Button
                    variant='outline'
                    className='w-full justify-between bg-[#2e2e2f] shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#ffffff14]'>
                    {/* {'진료과 선택'} */}

                    {field.value
                      ? departmentList?.find(
                          (item) => item.departmentId === field.value
                        )?.departmentName
                      : (
                        <span className='text-[#a3a3a3]'>
                          메인 진료과 선택
                        </span>
                      )}
                    <ChevronDown className='ml-2 h-4 w-4' />
                  </Button>
                </FormControl>
              </PopoverTrigger>
              <PopoverContent className='w-[270px] p-0 custom-scrollbar'>
                <Command>
                  <CommandInput placeholder='진료과 검색' />
                  <CommandList>
                    <CommandEmpty>검색결과가 없습니다.</CommandEmpty>
                    <CommandGroup>
                      {departmentList?.map((item) => (
                        <CommandItem
                          key={item.departmentId}
                          value={item.departmentId}
                          onSelect={() =>
                            form.setValue('mainDeptId', item.departmentId, {
                              shouldValidate: true
                            })
                          }>
                          {item.departmentName}
                          <Check
                            className={cn(
                              'ml-auto h-4 w-4',
                              field.value === item.departmentId
                                ? 'opacity-100'
                                : 'opacity-0'
                            )}
                          />
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  </CommandList>
                </Command>
              </PopoverContent>
            </Popover>
            <FormMessage
              className={cn(formState.errors.mainDeptId && 'text-red-600')}
            />
          </FormItem>
        );
      }}
    />
  );
};
