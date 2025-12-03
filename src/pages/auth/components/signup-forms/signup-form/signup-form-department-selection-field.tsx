import { Button } from '@/components/ui/button';

import {
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import { ResponseGlobalDepartmentListSchema } from '@/global-schema/global-comm-list/global-department-scheam';
import { openGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import { cn } from '@/lib/utils';
import { SignUpRequestSchema } from '@/pages/auth/schema/signup-form-schema';
import { LoaderCircle, X } from 'lucide-react';
import { UseFormReturn } from 'react-hook-form';
import { SignupFormPrimaryDepartment } from './signup-form-primary-department';
import { UpdateMemberFormSchema } from '@/pages/auth/schema/update-member-form-scema';

interface SignupFormMainDepartmentSelectionFieldProps {
  form:
    | UseFormReturn<SignUpRequestSchema>
    | UseFormReturn<UpdateMemberFormSchema>;
  name: 'mainDeptId' | 'subDeptIds';
  isLoading: boolean;
  departmentList: ResponseGlobalDepartmentListSchema;
  isError: boolean;
  refetch: () => void;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
}
export const SignupFormDepartmentSelectionField = ({
  form,
  name,
  isLoading,
  departmentList,
  isError,
  refetch,
  label = '메인 진료과',
  placeholder = '메인 진료과 선택',
  disabled = false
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

  const handleUnselect = (departmentId: string) => {
    const currentValue = (form as any).getValues(name);
    const currentSelectedIds = Array.isArray(currentValue) ? currentValue : [];
    const newSelectedIds = currentSelectedIds.filter(
      (id) => id !== departmentId
    );
    (form as any).setValue(name, newSelectedIds, { shouldValidate: true });
  };
  return (
    <FormField
      control={(form as any).control}
      name={name}
      render={({ field, formState }) => {
        return (
          <FormItem>
            <FormLabel className={cn(formState.errors[name] && 'text-red-600')}>
              {label}
            </FormLabel>
            <div
              className={cn(
                'w-full flex items-center justify-start flex-wrap gap-2 bg-[#2e2e2f] shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#ffffff14] rounded-md',
                field.value && field.value.length > 0 && '!p-3 h-auto'
              )}
              onClick={(e) => {
                e.preventDefault();
                if (disabled) return;
                openGlobalDialog(SignupFormPrimaryDepartment, {
                  id: 'signup-form-primary-department', // truyền thêm id cho dialog
                  name: name,
                  departmentList: departmentList,
                  selectedIds: field.value
                    ? Array.isArray(field.value)
                      ? field.value
                      : [field.value]
                    : [],
                  numberChoice: name === 'mainDeptId' ? 1 : 3,
                  onSelectedDepartment: (selectedIds: string[]) => {
                    (form as any).setValue(
                      name,
                      name === 'mainDeptId' ? selectedIds?.[0] : selectedIds
                    );
                    (form as any).clearErrors(name);
                  },
                  dialogContentProps: {
                    className:
                      ' w-[500px] custom-scrollbar p-4 pb-2 [&>button]:bg-[#CCCCCC] [&>button]:opacity-40 [&>button]:rounded-full [&>button]:w-6 [&>button]:h-6 [&>button]:text-black'
                  }
                });
              }}>
              {/* {'진료과 선택'} */}

              {field.value && field.value.length > 0 ? (
                name === 'mainDeptId' ? (
                  <div className='bg-[#3B3B3D] text-[#FF889B] text-sm px-3 py-1 rounded-md'>
                    {
                      departmentList?.find(
                        (item) => item.departmentId === field.value
                      )?.departmentName
                    }
                  </div>
                ) : (
                  Array.isArray(field.value) &&
                  field.value.map((departmentId) => (
                    <div
                      className='flex items-center gap-2 bg-[#3B3B3D] text-[#419EFF] text-sm px-3 py-1 rounded-md'
                      key={departmentId}
                      onClick={(e) => {
                        e.stopPropagation();
                      }}>
                      {
                        departmentList?.find(
                          (item) => item.departmentId === departmentId
                        )?.departmentName
                      }
                       {!disabled && (
                      <span
                        className='flex items-center rounded-full text-white bg-[#777777] hover:bg-[#c0c0c0] p-[2px]'
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          handleUnselect(departmentId);
                        }}>
                       
                          <X className='!h-[10px] !w-[10px] rounded-full' />
                      </span>
                      )}
                    </div>
                  ))
                )
              ) : (
                <span className='text-[#a3a3a3] p-2'>{placeholder}</span>
              )}
            </div>
            <FormMessage
              className={cn(formState.errors[name] && 'text-red-600')}
            />
          </FormItem>
        );
      }}
    />
  );
};
