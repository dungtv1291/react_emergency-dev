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
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover';
import { usePatientFieldDisabled } from '@/domain/patient/hooks/use-patient-field-disabled';
import { PatientInputFieldSchema } from '@/domain/patient/schema/patient-input-field-schema';
import { STATUS } from '@/domain/patient/schema/supabase-patient-field-schema';
import { useMutateServerPatientField } from '@/domain/patient/state/mutate/use-mutate-server-patient-update-field';
import { useMutateSupabasePatientField } from '@/domain/patient/state/mutate/use-mutate-supabase-update-field';
import { clearShareUpdatedPatient } from '@/domain/patient/state/store/use-share-updated-patient';
import { ResponseGlobalDepartmentListSchema } from '@/global-schema/department/department-schema';
import { useMediaQuery } from '@/hooks/use-media-query';
import { cn } from '@/lib/utils';
import { Check, ChevronDown } from 'lucide-react';
import React from 'react';
import { z } from 'zod';

interface ColumnDepartmentBoxProps {
  options: ResponseGlobalDepartmentListSchema;
  defaultValue: string | null; // e.g:'DEPART000' <- id 값
  name: string | null; // e.g:'내과' <- name 값

  patientId: string | null;
  hospitalId: string | null;
}
/**
 *
 * @description mutation
 * department는 Select 컴포넌트와는 다르게 선택시 id값을 value로 가지지 않고 name(label)을 가지기 때문에 id값으로 변환해서 mutate해야 함
 *
 *
 * id 값이 'DEPART000' 일경우 departmentName은 ''빈 문자열이다.!!!!
 */

const schema = z.object({ patientId: z.string(), hospitalId: z.string() });
export const ColumnDepartmentBox = ({
  name,
  options,
  patientId,
  hospitalId
}: ColumnDepartmentBoxProps) => {
  const validData = schema.parse({ patientId, hospitalId });
  const updateSupabasePatientFieldStatus = useMutateSupabasePatientField();
  const updateServerPatientField = useMutateServerPatientField();
  const fieldStatus = usePatientFieldDisabled({
    patientId: validData.patientId,
    fieldName: 'DEPARTMENT_ID'
  });

  const [value, setValue] = React.useState(name);
  const [isFocus, setIsFocus] = React.useState(false);
  const [isOpen, setIsOpen] = React.useState(false);

  const handleValueChange = (isOpen: boolean, selectedValue?: string) => {
    if (!validData.patientId) return;
    if (isOpen) {
      return updateSupabasePatientFieldStatus.mutate(
        {
          hospitalId: validData.hospitalId,
          patientId: validData.patientId,
          inputFieldId: 'DEPARTMENT_ID',
          status: STATUS.EDIT,
          updater_id: fieldStatus.currentUser,
          updater_name: fieldStatus.updaterName ?? null
        },
        {
          onSettled: () => {
            setIsFocus(true);
          }
        }
      );
    }

    const currentValue = selectedValue ?? value;
    const isDirtyField = currentValue?.toString() !== name?.toString();

    if (!isOpen) {
      if (isDirtyField) {
        const selectedOption = options.find(
          (opt) => opt.departmentName === currentValue
        );
        const departmentId = selectedOption ? selectedOption.departmentId : '';
        const submitData = {
          id: patientId,
          departmentId
        };
        updateServerPatientField.mutate(
          {
            endPoint: 'department',
            data: submitData as PatientInputFieldSchema['department'],
            field: {
              hospitalId: validData.hospitalId,
              patientId: validData.patientId,
              inputFieldId: 'DEPARTMENT_ID',
              status: STATUS.EDIT,
              updater_id: fieldStatus.currentUser,
              updater_name: fieldStatus.updaterName ?? null
            }
          },
          {
            onSettled: (_, __, variables) => {
              if (!variables || !variables.field?.patientId) return;

              updateSupabasePatientFieldStatus.mutate(
                {
                  hospitalId: validData.hospitalId,
                  patientId: validData.patientId,
                  inputFieldId: 'DEPARTMENT_ID',
                  status: STATUS.DONE,
                  updater_id: fieldStatus.currentUser,
                  updater_name: fieldStatus.updaterName ?? null
                },
                {
                  onSettled: (_, __, variables) => {
                    setIsFocus(false);
                    if (!variables || !variables.patientId) return;
                    clearShareUpdatedPatient(
                      'DEPARTMENT_ID',
                      variables.patientId
                    );
                  }
                }
              );
            }
          }
        );
      } else {
        return updateSupabasePatientFieldStatus.mutate({
          hospitalId: validData.hospitalId,
          patientId: validData.patientId,
          inputFieldId: 'DEPARTMENT_ID',
          status: STATUS.DONE,
          updater_id: fieldStatus.currentUser,
          updater_name: fieldStatus.updaterName ?? null
        });
      }
    }
  };
  // mount & update
  React.useEffect(() => {
    if (!patientId) return;
    if (
      fieldStatus.disabled &&
      fieldStatus.status === STATUS.EDIT &&
      !isFocus
    ) {
      setIsFocus(true);
    }
    if (
      !fieldStatus.disabled &&
      fieldStatus.status === STATUS.DONE &&
      isFocus
    ) {
      setIsFocus(false);
    }
  }, [fieldStatus.disabled, fieldStatus.status]);

  const handleSelect = (selectedName: string) => {
    // const selectedOption = options.find(
    //   (opt) => opt.departmentName === selectedName
    // );

    // const departmentId = selectedOption ? selectedOption.departmentId : '';
    // const submitData = {
    //   id: patientId,
    //   departmentId
    // };
    setValue(selectedName);
    setIsOpen(false);
    handleValueChange(false, selectedName);
    // updateServerPatientField.mutate(
    //   {
    //     endPoint: 'department',
    //     data: submitData as PatientInputFieldSchema['department'],
    //     field: {
    //       hospitalId: validData.hospitalId,
    //       patientId: validData.patientId,
    //       inputFieldId: 'DEPARTMENT_ID',
    //       status: STATUS.EDIT,
    //       updater_id: fieldStatus.currentUser
    //     }
    //   },
    //   {
    //     onSettled: (_, __, variables) => {
    //       if (!variables || !variables.field?.patientId) return;
    //       clearShareUpdatedPatient('DEPARTMENT_ID', variables.field.patientId);
    //     }
    //   }
    // );
  };

  const isDeskTop = useMediaQuery('(min-width: 996px)');
  const isDisabled =
    validData.patientId && isFocus ? fieldStatus.disabled : false;
  {
    /* 내가 편집중 */
  }
  const editingByME = validData.patientId && isFocus && !fieldStatus.disabled;
  {
    /* 다른사람이 편집중 */
  }
  const editingByOther = validData.patientId && isFocus && fieldStatus.disabled;

  return (
    <Popover
      open={isOpen}
      onOpenChange={(open) => {
        setIsOpen(open);
        handleValueChange(open);
        // if (!validData.patientId) return;
        // if (isOpen) {
        //   updateSupabasePatientFieldStatus.mutate(
        //     {
        //       hospitalId: validData.hospitalId,
        //       patientId: validData.patientId,
        //       inputFieldId: 'DEPARTMENT_ID',
        //       status: STATUS.EDIT,
        //       updater_id: fieldStatus.currentUser
        //     },
        //     {
        //       onSettled: () => {
        //         setIsFocus(true);
        //       }
        //     }
        //   );
        // }
        // if (!isOpen) {
        //   updateSupabasePatientFieldStatus.mutate(
        //     {
        //       hospitalId: validData.hospitalId,
        //       patientId: validData.patientId,
        //       inputFieldId: 'DEPARTMENT_ID',
        //       status: STATUS.DONE,
        //       updater_id: fieldStatus.currentUser
        //     },
        //     {
        //       onSettled: () => {
        //         setIsFocus(false);
        //       }
        //     }
        //   );
        // }
      }}>
      <PopoverTrigger asChild>
        <Button
          disabled={isDisabled}
          onClick={(e) => {
            e.stopPropagation();
          }}
          variant='outline'
          size='sm'
          className={cn(
            'flex h-10 items-center justify-between rounded-md border border-input text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 text-left bg-transparent w-full',
            'border border-transparent shadow-none', // 기본 보더색상 없애기 , 편집중 다른사람이 편집중일때 보더 색상 나오게 하기
            'px-1',
            // 'w-36',
            // 내가 편집중일때
            editingByME && 'dark:bg-black border-2 border-stone-50',
            //다른 사람 편집중
            editingByOther &&
              'dark:bg-[#444446] dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] dark:text-[#969696] border border-[#dfdfe0] pointer-events-none disabled:opacity-60'
          )}
          role='combobox'>
          {/* span의 width값 조절해서 truncat적용하자 */}
          <span className='pointer-events-none truncate inline-block font-light'>
            {value}
          </span>{' '}
          <ChevronDown className='h-4 w-4 opacity-50' />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        onClick={(e) => e.stopPropagation()}
        className='w-[160px] p-0 custom-scrollbar'
        align={isDeskTop ? 'start' : 'end'}>
        <Command>
          <CommandInput placeholder='Search...' />
          <CommandList>
            <CommandEmpty>검색결과가 없습니다.</CommandEmpty>
            <CommandGroup>
              {options.map(({ departmentId, departmentName }) => (
                <CommandItem key={departmentId} onSelect={handleSelect}>
                  <div
                    className={cn(
                      'mr-2 flex h-4 w-4 items-center justify-center rounded-sm border border-primary',
                      departmentName === value
                        ? 'bg-primary text-primary-foreground'
                        : 'opacity-50 [&_svg]:invisible'
                    )}>
                    <Check />
                  </div>
                  <span>{departmentName}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};
