import { Badge } from '@/components/ui/badge';
import { Button, buttonVariants } from '@/components/ui/button';
import { FormLabel } from '@/components/ui/form';
import { usePatientFieldDisabled } from '@/domain/patient/hooks/use-patient-field-disabled';
import { patientInputFieldSchemas } from '@/domain/patient/schema/patient-input-field-schema';
import { STATUS } from '@/domain/patient/schema/supabase-patient-field-schema';
import { useMutateServerPatientField } from '@/domain/patient/state/mutate/use-mutate-server-patient-update-field';
import { useMutateSupabasePatientField } from '@/domain/patient/state/mutate/use-mutate-supabase-update-field';
import {
  clearShareUpdatedPatient,
  useShareUpdatedPatient
} from '@/domain/patient/state/store/use-share-updated-patient';
import { clearTokensWithLogout } from '@/global-state/store/use-global-auth-store';
import { cn } from '@/lib/utils';
import React, { HTMLAttributes } from 'react';
import { FieldPath, FieldValues, useFormContext } from 'react-hook-form';
import { FormFieldProps } from '../../types/form-types';
import { FormInputField } from '../re-use/form-global-input';

export const PatientVitalSignsField = <T extends FieldValues>({
  control,
  className,
  disabled,
  ...props
}: FormFieldProps<T> & HTMLAttributes<HTMLDivElement>) => {
  const { getValues, resetField } = useFormContext();
  const patientId = getValues('id') as string | undefined;
  const hospitalId = getValues('hospitalId') as string;
  const updateSupabasePatientFieldStatus = useMutateSupabasePatientField();
  const updateServerPatientCodeIdField = useMutateServerPatientField();

  const updatedPatient = useShareUpdatedPatient((state) =>
    state.updates.get('VITAL_SIGNS')?.get(patientId ?? '')
  ) as FieldValues;
  const fieldStatus = usePatientFieldDisabled({
    patientId,
    fieldName: 'VITAL_SIGNS'
  });

  const [isFocus, setIsFocus] = React.useState(false);

  //RT UPDATE
  React.useEffect(() => {
    if (!patientId || !updatedPatient) return;

    const validData = patientInputFieldSchemas['vitalSigns']
      .strip()
      .parse(updatedPatient) as FieldValues;

    resetField('vitalSigns.sys', {
      defaultValue: validData.vitalSigns.sys
    });
    resetField('vitalSigns.dia', {
      defaultValue: validData.vitalSigns.dia
    });
    resetField('vitalSigns.heartRate', {
      defaultValue: validData.vitalSigns.heartRate
    });
    resetField('vitalSigns.breathRate', {
      defaultValue: validData.vitalSigns.breathRate
    });
    resetField('vitalSigns.oxygen', {
      defaultValue: validData.vitalSigns.oxygen
    });
    resetField('vitalSigns.temperature', {
      defaultValue: validData.vitalSigns.temperature
    });
    resetField('vitalSigns.glucose', {
      defaultValue: validData.vitalSigns.glucose
    });
    clearShareUpdatedPatient('VITAL_SIGNS', patientId);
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

  // unmount
  React.useEffect(() => {
    return () => {
      if (!patientId || !fieldStatus.hospitalId) return;
      if (
        fieldStatus.currentUser === fieldStatus.updater_id &&
        isFocus &&
        fieldStatus.status === STATUS.EDIT
      ) {
        updateSupabasePatientFieldStatus.mutate({
          hospitalId,
          patientId,
          inputFieldId: 'VITAL_SIGNS',
          status: STATUS.DONE,
          updater_id: fieldStatus.currentUser,
          updater_name: fieldStatus.updaterName ?? null
        });
      }
    };
  }, [isFocus, fieldStatus.status]);

  const handleFocus = () => {
    if (!patientId) return;
    if (isFocus) return;
    updateSupabasePatientFieldStatus.mutate({
      hospitalId,
      patientId,
      inputFieldId: 'VITAL_SIGNS',
      status: STATUS.EDIT,
      updater_id: fieldStatus.currentUser,
      updater_name: fieldStatus.updaterName ?? null
    });
    setIsFocus(true);
  };
  const handleBlur = () => {
    if (!patientId || !fieldStatus.hospitalId) return;
    if (!isFocus) return;
    setIsFocus(false);

    resetField('vitalSigns.sys');
    resetField('vitalSigns.dia');
    resetField('vitalSigns.heartRate');
    resetField('vitalSigns.breathRate');
    resetField('vitalSigns.oxygen');
    resetField('vitalSigns.temperature');
    resetField('vitalSigns.glucose');
  };

  const handleSubmit = () => {
    if (!patientId) return;
    if (!isFocus) return;
    updateServerPatientCodeIdField.mutate(
      {
        endPoint: 'vitalSigns',
        data: {
          id: patientId,
          vitalSigns: getValues('vitalSigns')
        },
        field: {
          hospitalId,
          inputFieldId: 'VITAL_SIGNS',
          patientId,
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
    <div
      className={cn(
        'flex flex-row w-full',

        editingByME && '',

        editingByOther && 'pointer-events-none',
        className
      )}
      {...props}
      tabIndex={-1} // div에 포커스 가능하도록 설정
      onFocus={handleFocus}
      onBlur={(e) => {
        const nextFocusTarget = e.relatedTarget as HTMLElement | null;
        const currentTarget = e.currentTarget;

        // 내부 input으로 이동한 경우 blur 무시
        if (nextFocusTarget && currentTarget.contains(nextFocusTarget)) {
          return;
        }

        // 진짜 외부로 나갔을 때만 blur 처리
        handleBlur();
      }}

      // div에 포커스 가능하도록 설정
    >
      {editingByOther && (
        <div className='relative'>
          <div className='text-xs absolute -top-4 left-0 z-50 w-fit truncate'>
            <Badge className='bg-yellow-500 p-0 px-1 !text-black '>
              {fieldStatus.updaterName ?? '익명 사용자'}
            </Badge>
          </div>
        </div>
      )}
      <FormLabel className='flex-shrink-0 mr-4 mt-1 dark:text-gray-300'>
        활력징후
      </FormLabel>
      <div className='flex flex-col gap-3 pb-3 z-40 relative [&_span]:dark:text-[#969696]'>
        <div className='flex [&_div]:flex [&_div]:gap-x-2'>
          <div>
            <FormInputField
              control={control}
              name={'vitalSigns.sys' as FieldPath<T>}
              placeholder='수축기'
              disabled={isDisabled}
              className={cn(
                'w-[70px]',
                editingByOther &&
                  '[&>input]:dark:bg-[#3D3D40] dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] border border-[#dfdfe0] rounded-md dark:text-[#969696] disabled:opacity-100',
                editingByME &&
                  '[&>input]:focus-within:dark:bg-black [&>input]:focus-within:border-2 [&>input]:focus-within:border-stone-50 rounded-lg'
              )}
            />
            <span className='pr-2'>/</span>
          </div>
          <div>
            <FormInputField
              control={control}
              placeholder='이완기'
              name={'vitalSigns.dia' as FieldPath<T>}
              disabled={isDisabled}
              className={cn(
                'w-[70px]',
                editingByOther &&
                  '[&>input]:dark:bg-[#3D3D40] dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] border border-[#dfdfe0] rounded-md dark:text-[#969696] disabled:opacity-100',
                editingByME &&
                  '[&>input]:focus-within:dark:bg-black [&>input]:focus-within:border-2 [&>input]:focus-within:border-stone-50 rounded-lg'
              )}
            />
            <span className='mr-2'>mmHg</span>
          </div>
          <div>
            <FormInputField
              control={control}
              name={'vitalSigns.heartRate' as FieldPath<T>}
              placeholder='맥박'
              disabled={isDisabled}
              className={cn(
                'w-20',
                editingByOther &&
                  '[&>input]:dark:bg-[#3D3D40] dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] border border-[#dfdfe0] rounded-md dark:text-[#969696] disabled:opacity-100',
                editingByME &&
                  '[&>input]:focus-within:dark:bg-black [&>input]:focus-within:border-2 [&>input]:focus-within:border-stone-50 rounded-lg'
              )}
            />
            <span className='pt-[4px]'>회</span>
          </div>
        </div>

        <div className='flex [&_div]:flex [&_div]:gap-x-2 [&_div]:items-center'>
          <div>
            <FormInputField
              control={control}
              name={'vitalSigns.breathRate' as FieldPath<T>}
              placeholder='호흡수'
              disabled={isDisabled}
              className={cn(
                'w-[50px]',
                editingByOther &&
                  '[&>input]:dark:bg-[#3D3D40] dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] border border-[#dfdfe0] rounded-md dark:text-[#969696] disabled:opacity-100',
                editingByME &&
                  '[&>input]:focus-within:dark:bg-black [&>input]:focus-within:border-2 [&>input]:focus-within:border-stone-50 rounded-lg'
              )}
            />
            <span className='mr-2 text-sm'>회</span>
          </div>
          <div>
            <FormInputField
              control={control}
              placeholder='산소포화도'
              name={'vitalSigns.oxygen' as FieldPath<T>}
              disabled={isDisabled}
              className={cn(
                'w-[50px]',
                editingByOther &&
                  '[&>input]:dark:bg-[#3D3D40] dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] border border-[#dfdfe0] rounded-md dark:text-[#969696] disabled:opacity-100',
                editingByME &&
                  '[&>input]:focus-within:dark:bg-black [&>input]:focus-within:border-2 [&>input]:focus-within:border-stone-50 rounded-lg'
              )}
            />
            <span className='mr-2 text-sm'>%</span>
          </div>
          <div>
            <FormInputField
              control={control}
              name={'vitalSigns.temperature' as FieldPath<T>}
              placeholder='체온'
              disabled={isDisabled}
              className={cn(
                'w-[60px]',
                editingByOther &&
                  '[&>input]:dark:bg-[#3D3D40] dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] border border-[#dfdfe0] rounded-md dark:text-[#969696] disabled:opacity-100',
                editingByME &&
                  '[&>input]:focus-within:dark:bg-black [&>input]:focus-within:border-2 [&>input]:focus-within:border-stone-50 rounded-lg'
              )}
            />
            <span className='mr-2 text-sm'>℃</span>
          </div>
          <div>
            <FormInputField
              control={control}
              name={'vitalSigns.glucose' as FieldPath<T>}
              placeholder='혈당'
              disabled={isDisabled}
              className={cn(
                'w-[60px]',
                editingByOther &&
                  '[&>input]:dark:bg-[#3D3D40] dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] border border-[#dfdfe0] rounded-md dark:text-[#969696] disabled:opacity-100',
                editingByME &&
                  '[&>input]:focus-within:dark:bg-black [&>input]:focus-within:border-2 [&>input]:focus-within:border-stone-50 rounded-lg'
              )}
            />
            <span className='text-sm'>mg/dL</span>
          </div>
        </div>
      </div>

      {editingByME && (
        <div className='relative'>
          <div className='absolute w-[320px] opacity-100 bottom-[-22px] right-4 z-30'>
            <Button
              type='button'
              className='dark:bg-red-800 h-6 w-full '
              onClick={handleSubmit}>
              <span className='dark:text-gray-300 text-xs font-bold tracking-tight'>
                입력 내용 적용하기
              </span>
            </Button>
          </div>
          {/* 내가 편집중일때 전체묶음 */}
          <div className='absolute z-10 dark:bg-black w-[375px] h-[132px] top-[-10px] -right-3 bottom-0 rounded-lg'></div>
        </div>
      )}
    </div>
  );
};
