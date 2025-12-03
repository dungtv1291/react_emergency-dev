import { Badge } from '@/components/ui/badge';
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
import { Check, ChevronDown, LoaderCircle, X } from 'lucide-react';
import { UseFormReturn } from 'react-hook-form';

interface SignupFormSubDepartmentSelectionFieldProps {
  form: UseFormReturn<SignUpRequestSchema>;
  name: 'subDeptIds';
  isLoading: boolean;
  departmentList?: ResponseGlobalDepartmentListSchema;
  isError: boolean;
  refetch: () => void;
  label?: string;
}

export const SignupFormSubDepartmentSelectionField = ({
  form,
  name,
  isLoading,
  departmentList,
  isError,
  refetch,
  label = '부 진료과'
}: SignupFormSubDepartmentSelectionFieldProps) => {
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

  const selectedDepartmentIds = form.watch(name) || [];
  const selectedDepartments =
    departmentList?.filter((dep) =>
      selectedDepartmentIds.includes(dep.departmentId)
    ) || [];

  const handleSelect = (departmentId: string) => {
    const currentSelectedIds = form.getValues(name) || [];
    if (currentSelectedIds.length >= 4) {
      return;
    }
    // 이미 선택된 경우 제거
    if (currentSelectedIds.includes(departmentId)) {
      const newSelectedIds = currentSelectedIds.filter(
        (id) => id !== departmentId
      );
      form.setValue(name, newSelectedIds, { shouldValidate: true });
      return;
    }
    // 최대 3개까지만 선택 가능
    if (currentSelectedIds.length >= 3) {
      form.setError(name, {
        message: '최대 3개까지만 선택 가능합니다.'
      });
      return;
    }
    // 새로운 부서 추가
    const newSelectedIds = [...currentSelectedIds, departmentId];
    form.setValue(name, newSelectedIds, { shouldValidate: true });
  };

  const handleUnselect = (departmentId: string) => {
    const currentSelectedIds = form.getValues(name) || [];
    const newSelectedIds = currentSelectedIds.filter(
      (id) => id !== departmentId
    );
    form.setValue(name, newSelectedIds, { shouldValidate: true });
  };

  return (
    <FormField
      name={name}
      control={form.control}
      render={({ formState }) => {
        return (
          <FormItem>
            <FormLabel
              className={cn(formState.errors.subDeptIds && 'text-red-600')}>
              {label}
            </FormLabel>
            <Popover
              onOpenChange={(open) => {
                if (!open) {
                  form.clearErrors(name);
                }
              }}>
              <PopoverTrigger asChild>
                <FormControl>
                  <Button
                    variant='outline'
                    className='w-full justify-between bg-[#2e2e2f] shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#ffffff14]'>
                    {/* {'진료과 선택'} */}

                    {selectedDepartmentIds.length > 0 ? (
                      `${selectedDepartmentIds.length}개 선택`
                    ) : (
                      <span className='text-[#a3a3a3]'>부 진료과 선택 (3개)</span>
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
                          onSelect={() => handleSelect(item.departmentId)}>
                          {item.departmentName}
                          <Check
                            className={cn(
                              'ml-auto h-4 w-4',
                              selectedDepartmentIds.includes(item.departmentId)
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
            <div className='pt-3 flex flex-wrap gap-2 w-full col-span-2 col-start-2 col-end-3'>
              {selectedDepartments.map((dep) => (
                <Badge
                  key={dep.departmentId}
                  variant='secondary'
                  className='flex items-center gap-1 justify-between w-auto dark:bg-[#3b3b3e] border border-[#616060] shadow-lg backdrop-blur-lg'>
                  {dep.departmentName}
                  <button
                    type='button'
                    onClick={() => handleUnselect(dep.departmentId)}
                    className='rounded-full hover:bg-muted-foreground/20 ml-1 p-1'>
                    <span className='flex items-center rounded-full bg-[#777777]'>
                      <X className='h-3 w-3 rounded-full' />
                    </span>
                  </button>
                </Badge>
              ))}
            </div>
            <FormMessage
              className={`${formState.errors.subDeptIds && 'text-red-600'}`}
            />
          </FormItem>
        );
      }}
    />
  );
};
