import { GlobalDialogCloseButton } from '@/components/@global/global-dialog-close';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { ResponseGlobalDepartmentListSchema } from '@/global-schema/global-comm-list/global-department-scheam';
import { GlobalDialogProps } from '@/global-state/types/global-dialog';
import { closeGlobalDialog } from '@/global-state/store/use-global-dialog-store';

interface SignupFormPrimaryDepartmentProps extends GlobalDialogProps {
  name: 'mainDeptId' | 'subDeptIds';
  departmentList: ResponseGlobalDepartmentListSchema;
  selectedIds: string[];
  onSelectedDepartment: (selectedDepartment: string[]) => void;
  numberChoice?: number;
}

export const SignupFormPrimaryDepartment = ({
  id,
  name,
  departmentList,
  selectedIds,
  onSelectedDepartment,
  numberChoice = 1
}: SignupFormPrimaryDepartmentProps) => {
  const [selectedDepartment, setSelectedDepartment] =
    useState<string[]>(selectedIds);

  const handleDepartmentSelect = (value: string) => {
    if (selectedDepartment.includes(value)) {
      setSelectedDepartment(selectedDepartment.filter((id) => id !== value));
      return;
    }
    if (selectedDepartment.length >= numberChoice) {
      setSelectedDepartment([
        ...selectedDepartment.slice(1, numberChoice),
        value
      ]);
    } else {
      setSelectedDepartment([...selectedDepartment, value]);
    }
  };

  const handleConfirm = () => {
    onSelectedDepartment(selectedDepartment);
    closeGlobalDialog(id);
  };

  return (
    <div className='h-[75dvh] flex flex-col gap-2'>
      <div>{`${name === 'mainDeptId' ? `주진료과 선택 (${numberChoice}개만 선택 가능)` : `부진료과 선택 (최대 ${numberChoice}개 선택 가능)`}`}</div>
        <div className='h-full grid grid-cols-2 gap-1 overflow-y-auto'>
          {departmentList.map((department) => (
            <button
              key={department.departmentId}
              onClick={() => handleDepartmentSelect(department.departmentId)}
              className={`bg-[#3B3B3D] px-4 py-2 rounded-md text-sm transition-colors ${
                selectedDepartment.includes(department.departmentId)
                  ? `text-[${name === 'mainDeptId' ? '#FF889B' : '#419EFF'}] font-bold bg-[#4B4B4D]`
                  : 'text-[#fff]'
              }`}>
              {department.departmentName}
            </button>
          ))}
        </div>
      <hr className='border-[#3B3B3D]' />
      <GlobalDialogCloseButton
        className='mt-[2px] dark:[&_button:nth-child(2)]:bg-[#8C1E22] dark:[&_button:nth-child(2)]:text-white 
      [&_button:nth-child(2)]:h-0 ml-auto [&_button:nth-child(1)]:hidden [&_button:nth-child(2)]:py-4 [&_button:nth-child(2)]:w-auto'>
        <Button onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          handleConfirm();
        }}>선택완료</Button>
      </GlobalDialogCloseButton>
    </div>
  );
};
