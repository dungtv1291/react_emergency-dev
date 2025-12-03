import { Badge } from '@/components/ui/badge';
import { Button, buttonVariants } from '@/components/ui/button';
import { usePatientFieldDisabled } from '@/domain/patient/hooks/use-patient-field-disabled';
import { STATUS } from '@/domain/patient/schema/supabase-patient-field-schema';
import { useMutateServerPatientField } from '@/domain/patient/state/mutate/use-mutate-server-patient-update-field';
import { useMutateSupabasePatientField } from '@/domain/patient/state/mutate/use-mutate-supabase-update-field';
import {
  clearShareUpdatedPatient,
  useShareUpdatedPatient
} from '@/domain/patient/state/store/use-share-updated-patient';
import { clearTokensWithLogout } from '@/global-state/store/use-global-auth-store';
import { cn } from '@/lib/utils';
import { SwitchProps } from '@radix-ui/react-switch';
import React, { HTMLAttributes } from 'react';
import { FieldPath, FieldValues, useFormContext } from 'react-hook-form';
import { FormFieldProps } from '../../types/form-types';
import FormGlobalSwitchField from '../re-use/form-global-switch-field';
import { FormLabel } from '@/components/ui/form';
import { Timer } from 'lucide-react';
import { formatDateYMDHMSWithTimezone } from '@/utils/date-format';

export const FormGlobalRevivalsField = <T extends FieldValues>({
  control,
  disabled = false,
  className,
  badgeClassName,
  bgEditbyOtherClassName,
  label,
  ...props
}: FormFieldProps<T> &
  HTMLAttributes<HTMLDivElement> &
  SwitchProps & {
    label?: string;
    badgeClassName?: string;
    bgEditbyOtherClassName?: string;
  }) => {
  const { getValues, setValue, resetField } = useFormContext();
  const updateSupabasePatientFieldStatus = useMutateSupabasePatientField();
  const patientId = getValues('id') as string | undefined;
  const updateServerPatientRevivalFields = useMutateServerPatientField();

  const updatedPatient = useShareUpdatedPatient((state) =>
    state.updates.get('REVIVAL')?.get(patientId ?? '')
  ) as FieldValues;
  const fieldStatus = usePatientFieldDisabled({
    patientId,
    fieldName: 'REVIVAL'
  });

  const [isFocus, setIsFocus] = React.useState(false);
  const [timeLeft, setTimeLeft] = React.useState(0);
  const [showTimer, setShowTimer] = React.useState(false);

  // RT UPDATE
  React.useEffect(() => {
    if (!updatedPatient || !patientId) return;

    resetField('revivalCpr', {
      defaultValue: updatedPatient.revivalCpr
    });
    resetField('revivalEcmo', {
      defaultValue: updatedPatient.revivalEcmo
    });
    resetField('revivalEtc', {
      defaultValue: updatedPatient.revivalEtc
    });
    resetField('cprStartPnttm', {
      defaultValue: updatedPatient.cprStartPnttm
    });
    resetField('cprEndPnttm', {
      defaultValue: updatedPatient.cprEndPnttm
    });
    clearShareUpdatedPatient('REVIVAL', patientId);
  }, [updatedPatient]);

  // Calculate time left based on cprStartPnttm
  React.useEffect(() => {
    const cprStartPnttm = getValues('cprStartPnttm');
    const revivalCpr = control._defaultValues.revivalCpr;

    if (!cprStartPnttm || !revivalCpr) {
      setShowTimer(false);
      setTimeLeft(0);
      return;
    }

    const startTime = new Date(cprStartPnttm).getTime();
    const currentTime = new Date(formatDateYMDHMSWithTimezone()).getTime();

    const elapsedSeconds = Math.floor((currentTime - startTime) / 1000);
    const remainingSeconds = 30 * 60 - elapsedSeconds;

    if (remainingSeconds <= 0) {
      setShowTimer(false);
      setTimeLeft(0);
      // Auto turn off CPR when time is up
      // setValue('revivalCpr', false);
      // setValue('cprEndPnttm', new Date().toISOString());
    } else {
      setShowTimer(true);
      setTimeLeft(remainingSeconds);
    }
  }, [control._defaultValues.revivalCpr, getValues, setValue]);

  // Timer countdown
  React.useEffect(() => {
    if (!showTimer || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          setShowTimer(false);
          // Auto turn off CPR when time is up
          // setValue('revivalCpr', false);
          // setValue('cprEndPnttm', new Date().toISOString());
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [showTimer, timeLeft, setValue]);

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
          inputFieldId: 'REVIVAL',
          status: STATUS.DONE,
          updater_id: fieldStatus.currentUser,
          updater_name: fieldStatus.updaterName ?? null
        });
      }
    };
  }, [isFocus, fieldStatus.status]);

  // 내가 편집중일 때

  const handleChange = (field: string, checked: boolean) => {
    setValue(field, checked);
    if (!patientId || !fieldStatus.hospitalId) return;
    if (isFocus) return;
    resetField('revivalCpr');
    resetField('revivalEcmo');
    resetField('revivalEtc');
    resetField('cprStartPnttm');
    resetField('cprEndPnttm');
    updateSupabasePatientFieldStatus.mutate(
      {
        hospitalId: fieldStatus.hospitalId,
        patientId,
        inputFieldId: 'REVIVAL',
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
        inputFieldId: 'REVIVAL',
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

    // Handle CPR toggle specifically
    if (getValues('revivalCpr') === true) {
      // Turn on CPR - set start time
      setValue('cprStartPnttm', formatDateYMDHMSWithTimezone());
      setValue('cprEndPnttm', null);
    } else {
      // Turn off CPR - set end time
      setValue('cprEndPnttm', formatDateYMDHMSWithTimezone());
      setShowTimer(false);
      setTimeLeft(0);
    }
    updateServerPatientRevivalFields.mutate(
      {
        endPoint: 'revival',
        data: {
          id: patientId,
          revivalCpr: getValues('revivalCpr'),
          cprStartPnttm: getValues('cprStartPnttm'),
          cprEndPnttm: getValues('cprEndPnttm'),
          revivalEcmo: getValues('revivalEcmo'),
          revivalEtc: getValues('revivalEtc')
        },
        field: {
          hospitalId: fieldStatus.hospitalId,
          patientId,
          inputFieldId: 'REVIVAL',
          status: STATUS.EDIT,
          updater_id: fieldStatus.currentUser,
          updater_name: fieldStatus.updaterName ?? null
        }
      },
      {
        onSuccess: (_) => {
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
  if (updateServerPatientRevivalFields.error) {
    return (
      <div>
        <div className={buttonVariants({ variant: 'destructive' })}>
          에러 발생
        </div>
        <Button onClick={() => updateServerPatientRevivalFields.reset()}>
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
          editingByME && 'z-30'
        )}>
        <div className='flex items-center w-full gap-4 mt-2'>
          {editingByOther && (
            <div
              className={cn(
                'text-xs absolute -top-3 -left-0 z-50 w-fit truncate',
                badgeClassName
              )}>
              <Badge className='bg-yellow-500 p-0 px-1 !text-black '>
                {fieldStatus.updaterName ?? '익명 사용자'}
              </Badge>
            </div>
          )}
          {label && (
            <FormLabel className='whitespace-nowrap dark:text-gray-300'>
              {label}
            </FormLabel>
          )}

          <div className='flex items-center w-full gap-4 ml-1 flex-switch relative'>
            {showTimer && timeLeft > 0 && (
              <span
                className={cn(
                  editingByME && 'z-30',
                  'flex items-center gap-1 absolute text-[12px] text-[#b5b5b5] px-2 py-[3px] rounded-full dark:bg-[#595858] shadow-[0px 3px 6px #00000029] top-7 left-7'
                )}>
                <span
                  className='absolute bottom-[24px] left-7 w-0 h-0 
                        border-l-[4px] border-r-[4px] border-b-[4px] 
                        border-l-transparent border-r-transparent border-b-[#595858] z-10'
                />
                <Timer width={12} height={12} /> {Math.floor(timeLeft / 60)}:
                {(timeLeft % 60).toString().padStart(2, '0')}
              </span>
            )}

            <FormGlobalSwitchField
              control={control}
              name={'revivalCpr' as FieldPath<T>}
              label='CPR'
              onCheckedChange={(checked) => handleChange('revivalCpr', checked)}
              disabled={isDisabled}
              className={cn(
                'gap-4',
                editingByOther ? 'dark:text-[#969696]' : '',
                control._formState.errors.revivalCpr?.type === 'historyChange'
                  ? '[&>button[role="switch"]]:!shadow-[0px_0px_1px_2px_#3b82f6] [&>button[role="switch"]]:!opacity-100'
                  : ''
              )}
            />
            <FormGlobalSwitchField
              control={control}
              name={'revivalEcmo' as FieldPath<T>}
              label='ECMO'
              onCheckedChange={(checked) =>
                handleChange('revivalEcmo', checked)
              }
              disabled={isDisabled}
              className={cn(
                'gap-4',
                editingByOther ? 'dark:text-[#969696]' : '',
                control._formState.errors.revivalEcmo?.type === 'historyChange'
                  ? '[&>button[role="switch"]]:!shadow-[0px_0px_1px_2px_#3b82f6] [&>button[role="switch"]]:!opacity-100'
                  : ''
              )}
            />
            <FormGlobalSwitchField
              control={control}
              name={'revivalEtc' as FieldPath<T>}
              label='기타'
              onCheckedChange={(checked) => handleChange('revivalEtc', checked)}
              disabled={isDisabled}
              className={cn(
                'gap-4',
                editingByOther ? 'dark:text-[#969696]' : '',
                control._formState.errors.revivalEtc?.type === 'historyChange'
                  ? '[&>button[role="switch"]]:!shadow-[0px_0px_1px_2px_#3b82f6] [&>button[role="switch"]]:!opacity-100'
                  : ''
              )}
            />
          </div>
        </div>
      </div>

      {/* 내가편집 중일때 저장 */}
      {editingByME && (
        <div className='relative'>
          <div className='absolute w-full -top-7 right-[320px] z-50  edit-btn-2 '>
            <Button
              type='button'
              className='dark:bg-red-800 h-6 w-[290px]'
              onClick={handleSubmit}>
              <span className='dark:text-gray-300 text-xs font-bold tracking-tight'>
                입력 내용 적용하기
              </span>
            </Button>
          </div>

          {/* 내가 편집중일때 전체묶음 */}
          <div className='relative'>
            <div className='edit-bg absolute dark:bg-black dark:shadow-[inset_1px_3px_3px_rgba(0,0,0,0.4)] w-[330px] h-[110px] -top-10 right-[10px] rounded-lg edit-bg-2'></div>
          </div>
        </div>
      )}

      {/* 다른 사용자 가 편집중 */}
      {editingByOther && (
        <div className='relative'>
          <div
            className={cn(
              'absolute w-[302px] h-[40px] top-[-2px] right-10 -z-10',
              'dark:bg-[#3D3D40] dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] border border-[#dfdfe0] rounded-md disabled:opacity-100 edit-other',
              bgEditbyOtherClassName
            )}></div>
        </div>
      )}
    </div>
  );
};
