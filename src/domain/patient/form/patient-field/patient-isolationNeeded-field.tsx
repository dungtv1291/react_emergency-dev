import { FormControl, FormLabel, FormMessage } from '@/components/ui/form';
import { usePatientFieldDisabled } from '@/domain/patient/hooks/use-patient-field-disabled';
// import { patientInputFieldSchemas } from '@/domain/patient/schema/patient-input-field-schema';
import { STATUS } from '@/domain/patient/schema/supabase-patient-field-schema';
import { useMutateServerPatientField } from '@/domain/patient/state/mutate/use-mutate-server-patient-update-field';
import { useMutateSupabasePatientField } from '@/domain/patient/state/mutate/use-mutate-supabase-update-field';
import {
  clearShareUpdatedPatient,
  useShareUpdatedPatient
} from '@/domain/patient/state/store/use-share-updated-patient';
import React, { HTMLAttributes } from 'react';
import { FieldPath, FieldValues, useFormContext } from 'react-hook-form';
import { FormFieldProps } from '../../types/form-types';
import FormGlobalSwitchField from '../re-use/form-global-switch-field';
import { Button, buttonVariants } from '@/components/ui/button';
import { SwitchProps } from '@radix-ui/react-switch';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { clearTokensWithLogout } from '@/global-state/store/use-global-auth-store';

export const PatientIsolationNeededField = <T extends FieldValues>({
  control,
  disabled,
  className,
  badgeClassName,
  ...props
}: FormFieldProps<T> &
  HTMLAttributes<HTMLDivElement> &
  SwitchProps & {
    badgeClassName?: string;
  }) => {
  const updateServerPatientIsolationField = useMutateServerPatientField();
  const { getValues, setValue, resetField } = useFormContext();

  const patientId = getValues('id') as string;

  const updatedPatient = useShareUpdatedPatient((state) =>
    state.updates.get('ISOLATION_NEEDED')?.get(patientId ?? '')
  ) as FieldValues;
  const fieldStatus = usePatientFieldDisabled({
    patientId,
    fieldName: 'ISOLATION_NEEDED'
  });

  const updateSupabasePatientFieldStatus = useMutateSupabasePatientField();
  const [isFocus, setIsFocus] = React.useState(false);
  //update
  React.useEffect(() => {
    if (!updatedPatient) return;

    resetField('isolationContact', {
      defaultValue: updatedPatient.isolationContact
    });
    resetField('isolationDroplet', {
      defaultValue: updatedPatient.isolationDroplet
    });
    resetField('isolationCre', {
      defaultValue: updatedPatient.isolationCre
    });
    resetField('isolationEtc', {
      defaultValue: updatedPatient.isolationEtc
    });
    clearShareUpdatedPatient('ISOLATION_NEEDED', patientId);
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

  // update, unmount  supabase patient field status 상태변경
  React.useEffect(() => {
    return () => {
      if (!patientId || !fieldStatus.hospitalId) return;
      if (
        fieldStatus.currentUser === fieldStatus.updater_id &&
        isFocus &&
        fieldStatus.status === STATUS.EDIT
      ) {
        updateSupabasePatientFieldStatus.mutate({
          hospitalId: fieldStatus.hospitalId,
          patientId,
          inputFieldId: 'ISOLATION_NEEDED',
          status: STATUS.DONE,
          updater_id: fieldStatus.currentUser,
          updater_name: fieldStatus.updaterName ?? null
        });
      }
    };
  }, [isFocus, fieldStatus.status]);

  const handleChange = (field: string, checked: boolean) => {
    setValue(field, checked);
    if (!patientId || !fieldStatus.hospitalId) return;
    if (isFocus) return;
    resetField('isolationContact');
    resetField('isolationDroplet');
    resetField('isolationCre');
    resetField('isolationEtc');
    updateSupabasePatientFieldStatus.mutate(
      {
        hospitalId: fieldStatus.hospitalId as string,
        patientId,
        inputFieldId: 'ISOLATION_NEEDED',
        status: STATUS.EDIT,
        updater_id: fieldStatus.currentUser,
        updater_name: fieldStatus.updaterName ?? null
      },
      {
        onSuccess: () => {
          setIsFocus(true);
        }
      }
    );
  };

  const handleFocus = () => {
    if (!patientId || !fieldStatus.hospitalId) return;
    if (isFocus) return;
    updateSupabasePatientFieldStatus.mutate(
      {
        hospitalId: fieldStatus.hospitalId,
        patientId,
        inputFieldId: 'ISOLATION_NEEDED',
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
  };

  const handleBlur = () => {
    if (!patientId || !fieldStatus.hospitalId) return;
    if (!isFocus || fieldStatus.status === STATUS.DONE) return;
    setIsFocus(false);
  };

  const handleSubmit = () => {
    if (!patientId || !fieldStatus.hospitalId) return;
    updateServerPatientIsolationField.mutate(
      {
        endPoint: 'isolationNeeded',
        data: {
          isolationContact: getValues('isolationContact'),
          isolationDroplet: getValues('isolationDroplet'),
          isolationCre: getValues('isolationCre'),
          isolationEtc: getValues('isolationEtc'),
          isolationNeeded:
            getValues('isolationContact') ||
            getValues('isolationDroplet') ||
            getValues('isolationCre') ||
            getValues('isolationEtc'),
          id: patientId
        },
        field: {
          hospitalId: fieldStatus.hospitalId,
          patientId,
          inputFieldId: 'ISOLATION_NEEDED',
          status: STATUS.EDIT,
          updater_id: fieldStatus.currentUser,
          updater_name: fieldStatus.updaterName ?? null
        }
      },
      {
        onSettled: (_, __) => {
          setIsFocus(false);
        }
      }
    );
  };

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
  if (updateServerPatientIsolationField.error) {
    return (
      <div>
        <div className={buttonVariants({ variant: 'destructive' })}>
          에러 발생
        </div>
        <Button onClick={() => updateServerPatientIsolationField.reset()}>
          reset
        </Button>
        <Button onClick={() => clearTokensWithLogout()}>재 로그인</Button>
      </div>
    );
  }
  return (
    <div
      className={cn(
        'flex',
        // 내가 편집중일 때 css
        editingByME && '',
        // 다른 사용자가 편집중일 때 css
        editingByOther && 'pointer-events-none',
        className
      )}
      onFocusCapture={handleFocus}
      {...props}
      onBlurCapture={(e) => {
        const nextFocusTarget = e.relatedTarget as HTMLElement | null;
        const currentTarget = e.currentTarget;

        // nextFocusTarget이 null이거나, div 외부로 포커스가 이동한 경우에만 handleBlur 호출
        if (!nextFocusTarget || !currentTarget.contains(nextFocusTarget)) {
          handleBlur();
        }
      }}
      // handleBlur를 위한 tabIndex
      tabIndex={-1}>
      <div
        className={cn(
          'flex whitespace-nowrap justify-between items-center gap-6 w-full relative',
          editingByME && 'z-40'
        )}>
        <div className='flex items-center gap-3'>
          {editingByOther && (
            <div
              className={cn(
                'text-xs absolute -top-5 -left-0 z-50 w-fit truncate',
                badgeClassName
              )}>
              <Badge className='bg-yellow-500 p-0 px-1 !text-black '>
                {fieldStatus.updaterName ?? '익명 사용자'}
              </Badge>
            </div>
          )}
          <FormLabel className='w-16'>격리필요</FormLabel>
          <FormControl>
            <div className='flex items-center w-full gap-4 ml-1'>
              <FormGlobalSwitchField
                control={control}
                name={'isolationContact' as FieldPath<T>}
                label='접촉'
                onCheckedChange={(checked) =>
                  handleChange('isolationContact', checked)
                }
                disabled={isDisabled}
                className={cn(
                  editingByOther ? 'dark:text-[#969696]' : '',
                  control._formState.errors.isolationContact?.type ===
                    'historyChange'
                    ? '[&>button[role="switch"]]:!shadow-[0px_0px_1px_2px_#3b82f6] [&>button[role="switch"]]:!opacity-100'
                    : ''
                )}
              />
              <FormGlobalSwitchField
                control={control}
                name={'isolationDroplet' as FieldPath<T>}
                label='비말'
                onCheckedChange={(checked) =>
                  handleChange('isolationDroplet', checked)
                }
                disabled={isDisabled}
                className={cn(
                  editingByOther ? 'dark:text-[#969696]' : '',
                  control._formState.errors.isolationDroplet?.type ===
                    'historyChange'
                    ? '[&>button[role="switch"]]:!shadow-[0px_0px_1px_2px_#3b82f6] [&>button[role="switch"]]:!opacity-100'
                    : ''
                )}
              />
              <FormGlobalSwitchField
                control={control}
                name={'isolationCre' as FieldPath<T>}
                label='CRE'
                onCheckedChange={(checked) =>
                  handleChange('isolationCre', checked)
                }
                disabled={isDisabled}
                className={cn(
                  editingByOther ? 'dark:text-[#969696]' : '',
                  control._formState.errors.isolationCre?.type ===
                    'historyChange'
                    ? '[&>button[role="switch"]]:!shadow-[0px_0px_1px_2px_#3b82f6] [&>button[role="switch"]]:!opacity-100'
                    : ''
                )}
              />
              <FormGlobalSwitchField
                control={control}
                name={'isolationEtc' as FieldPath<T>}
                label='기타'
                onCheckedChange={(checked) =>
                  handleChange('isolationEtc', checked)
                }
                disabled={isDisabled}
                className={cn(
                  editingByOther ? 'dark:text-[#969696]' : '',
                  control._formState.errors.isolationEtc?.type ===
                    'historyChange'
                    ? '[&>button[role="switch"]]:!shadow-[0px_0px_1px_2px_#3b82f6] [&>button[role="switch"]]:!opacity-100'
                    : ''
                )}
              />
            </div>
          </FormControl>

          <FormMessage />
        </div>
      </div>
      {/* 내가편집 중일때 저장 */}
      {editingByME && (
        <div className='relative'>
          <div className='absolute w-full -bottom-9 right-[320px] z-50 edit-btn-2'>
            <Button
              type='button'
              className='dark:bg-red-800 h-6 w-[300px]'
              onClick={handleSubmit}>
              <span className='dark:text-gray-300 text-xs font-bold tracking-tight'>
                입력 내용 적용하기
              </span>
            </Button>
          </div>

          {/* 내가 편집중일때 전체묶음 */}
          <div className='relative'>
            <div className='edit-bg absolute z-30 dark:bg-black dark:shadow-[inset_1px_3px_3px_rgba(0,0,0,0.4)] w-[340px] h-[94px] -top-5 right-1 rounded-lg edit-bg-2'></div>
          </div>
        </div>
      )}

      {/* 다른 사용자 가 편집중 */}
      {editingByOther && (
        <div className='relative'>
          <div
            className='
            absolute w-[350px] h-[45px] -top-3 -right-2 -z-10
            dark:bg-[#3D3D40] dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] border border-[#dfdfe0] rounded-md disabled:opacity-100 edit-other'></div>
        </div>
      )}
    </div>
  );
};
