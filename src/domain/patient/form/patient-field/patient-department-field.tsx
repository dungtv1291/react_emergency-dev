import { Badge } from '@/components/ui/badge';
import { Button, buttonVariants } from '@/components/ui/button';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { usePatientFieldDisabled } from '@/domain/patient/hooks/use-patient-field-disabled';
import {
  patientInputFieldSchemas,
  REPLACE_EMPTY
} from '@/domain/patient/schema/patient-input-field-schema';
import { STATUS } from '@/domain/patient/schema/supabase-patient-field-schema';
import { useMutateServerPatientField } from '@/domain/patient/state/mutate/use-mutate-server-patient-update-field';
import { useMutateSupabasePatientField } from '@/domain/patient/state/mutate/use-mutate-supabase-update-field';
import {
  clearShareUpdatedPatient,
  useShareUpdatedPatient
} from '@/domain/patient/state/store/use-share-updated-patient';
import { clearTokensWithLogout } from '@/global-state/store/use-global-auth-store';
import { cn } from '@/lib/utils';
import { SelectProps } from '@radix-ui/react-select';
import React, { HTMLAttributes } from 'react';
import { FieldPath, FieldValues, useFormContext } from 'react-hook-form';
import { FormPatientDepartmentFieldProps } from '../../types/form-types';

export const PatientDepartmentField = <T extends FieldValues>({
  options,
  control,
  disabled,
  label,
  className,
  placeholder,
  onOpenChange,
  onValueChange,
  ...props
}: FormPatientDepartmentFieldProps<T> &
  HTMLAttributes<HTMLDivElement> &
  SelectProps) => {
  const { getValues, resetField } = useFormContext();
  const patientId = getValues('id') as string | undefined;
  const updatedPatient = useShareUpdatedPatient((state) =>
    state.updates.get('DEPARTMENT_ID')?.get(patientId ?? '')
  );
  const updateSupabasePatientFieldStatus = useMutateSupabasePatientField();
  const updateServerPatientCodeIdField = useMutateServerPatientField();
  const fieldStatus = usePatientFieldDisabled({
    patientId,
    fieldName: 'DEPARTMENT_ID'
  });

  const [isFocus, setIsFocus] = React.useState(false);

  //departmentId :"DEPART018"
  // departmentName : "소화기내과"

  //RT UPDATE
  React.useEffect(() => {
    if (!updatedPatient || !patientId) return;
    const validValue = patientInputFieldSchemas['department']
      .strip()
      .parse(updatedPatient);
    resetField('departmentId', {
      defaultValue: validValue.departmentId,
      keepDirty: false
    });
    clearShareUpdatedPatient('DEPARTMENT_ID', patientId);
  }, [updatedPatient]);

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

  const isDisabled =
    patientId && isFocus && !disabled ? fieldStatus.disabled : disabled;
  {
    /* 내가 편집중 */
  }
  const editingByME =
    patientId && isFocus && !fieldStatus.disabled && !disabled;
  {
    /* 다른사람이 편집중 */
  }
  const editingByOther =
    patientId && isFocus && fieldStatus.disabled && !disabled;

  // error
  if (updateServerPatientCodeIdField.error) {
    return (
      <div>
        <div className={buttonVariants({ variant: 'destructive' })}>
          에러 발생
        </div>
        <Button onClick={() => updateServerPatientCodeIdField.reset()}>
          reset
        </Button>
        <Button onClick={() => clearTokensWithLogout()}>재 로그인</Button>
      </div>
    );
  }
  return (
    <FormField
      control={control}
      name={'departmentId' as FieldPath<T>}
      render={({ field, formState }) => {
        const handleValueChange = (isOpen: boolean) => {
          if (!patientId || !fieldStatus.hospitalId) return;
          if (isOpen) {
            return updateSupabasePatientFieldStatus.mutate(
              {
                hospitalId: fieldStatus.hospitalId,
                patientId,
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
          const isDirtyField =
            field.value !== formState.defaultValues?.['departmentId'];
          if (!isOpen) {
            if (isDirtyField) {
              return updateServerPatientCodeIdField.mutate(
                {
                  endPoint: 'department',
                  data: {
                    departmentId: field.value,
                    id: patientId
                  },
                  field: {
                    hospitalId: fieldStatus.hospitalId,
                    patientId,
                    inputFieldId: 'DEPARTMENT_ID',
                    status: STATUS.EDIT,
                    updater_id: fieldStatus.currentUser,
                    updater_name: fieldStatus.updaterName ?? null
                  }
                },
                {
                  onSettled(_, __) {
                    updateSupabasePatientFieldStatus.mutate(
                      {
                        hospitalId: fieldStatus.hospitalId as string,
                        patientId,
                        inputFieldId: 'DEPARTMENT_ID',
                        status: STATUS.DONE,
                        updater_id: fieldStatus.currentUser,
                        updater_name: fieldStatus.updaterName ?? null
                      },
                      {
                        onSettled: () => {
                          setIsFocus(false);
                        }
                      }
                    );
                  }
                }
              );
            } else {
              return updateSupabasePatientFieldStatus.mutate(
                {
                  hospitalId: fieldStatus.hospitalId as string,
                  patientId,
                  inputFieldId: 'DEPARTMENT_ID',
                  status: STATUS.DONE,
                  updater_id: fieldStatus.currentUser,
                  updater_name: fieldStatus.updaterName ?? null
                },
                {
                  onSettled: () => {
                    setIsFocus(false);
                  }
                }
              );
            }
          }
        };

        return (
          <FormItem
            {...props}
            className='w-full flex items-center justify-between gap-3 dark:text-gray-300 relative'>
            {editingByOther && (
              <div
                className={
                  'text-xs absolute -top-1 -left-0 z-50 w-fit truncate'
                }>
                <Badge className='bg-yellow-500 p-0 px-1 !text-black '>
                  {fieldStatus.updaterName ?? '익명 사용자'}
                </Badge>
              </div>
            )}
            <div
              className={cn('flex items-center w-full gap-3 mt-2', className)}>
              <FormLabel
                className={`${label ? '' : 'hidden'} whitespace-nowrap dark:text-gray-300`}>
                {label}
              </FormLabel>

              {/* 내가 편집중 */}
              {/* {editingByME && ''} */}

              <Select
                disabled={isDisabled}
                value={field.value}
                onOpenChange={handleValueChange}
                onValueChange={field.onChange}>
                <FormControl>
                  <SelectTrigger
                    className={cn(
                      'dark:text-gray-300',
                      'flex items-center w-full',
                      'dark:bg-[#252526] dark:shadow-[inset_0px_2px_3px_#00000050,0px_0px_2px_#FFFFFF29] h-8',
                      editingByME && 'dark:bg-black border border-stone-50',
                      editingByOther &&
                        'dark:bg-[#3D3D40] dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] border border-[#dfdfe0] dark:text-[#969696] pointer-events-none'
                    )}>
                    <SelectValue placeholder={placeholder} />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {options.map((option) => {
                    if (option.departmentName.length === 0)
                      return (
                        <SelectItem
                          key={option.departmentId}
                          value={option.departmentId.toString()}>
                          {REPLACE_EMPTY.REPLACE_LABEL}
                        </SelectItem>
                      );
                    return (
                      <SelectItem
                        key={option.departmentId}
                        value={option.departmentId.toString()}>
                        {option.departmentName}
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>
            </div>
            <FormMessage />
          </FormItem>
        );
      }}
    />
  );
};
