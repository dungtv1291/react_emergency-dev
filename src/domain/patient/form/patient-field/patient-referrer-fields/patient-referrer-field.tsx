import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { usePatientFieldDisabled } from '@/domain/patient/hooks/use-patient-field-disabled';
import { patientInputFieldSchemas } from '@/domain/patient/schema/patient-input-field-schema';
import { STATUS } from '@/domain/patient/schema/supabase-patient-field-schema';
import { useMutateServerPatientField } from '@/domain/patient/state/mutate/use-mutate-server-patient-update-field';
import { useMutateSupabasePatientField } from '@/domain/patient/state/mutate/use-mutate-supabase-update-field';
import {
  clearShareUpdatedPatient,
  useShareUpdatedPatient
} from '@/domain/patient/state/store/use-share-updated-patient';
import { cn } from '@/lib/utils';
import { Asterisk } from 'lucide-react';
import React, { HTMLAttributes } from 'react';
import { FieldPath, FieldValues, useFormContext } from 'react-hook-form';
import { FormPatientReferrerFieldProps } from '../../../types/form-types';
import { FormInputField } from '../../re-use/form-global-input';
import { PatientHospitalGroupField } from './patient-hospital-group-field';
import { PatientHospitalPopoverField } from './patient-hospital-popover-field';
/**
 *
 * referrerCodeId가 50이면 referrerId값이 필수로 들어가야함
 * referrerCodeId가 50이 아니면 referrerName값이 ''|'...'로 들어가야함
 *
 * 따라서 3가지 값 보낼 때
 * referrerCodeId :Required
 * referrerId :Required if referrerCodeId === 50
 * referrerName :Required if referrerCodeId !== 50
 * referrerId : null | codeId
 * referrerName : null | name
 *
 *
 *
 *
 *
 * referrerCodeId 는 전원요청일 때 -1  전원요청완료일 때 -2
 *
 * @param param0
 * @returns
 */

export const PatientReferrerFields = <T extends FieldValues>({
  control,
  globalState,
  className,
  disabled,
  ...props
}: FormPatientReferrerFieldProps<T> & HTMLAttributes<HTMLDivElement>) => {
  const { watch, getValues, setValue, resetField, clearErrors } =
    useFormContext();

  const patientId = getValues('id') as string | undefined;

  const fieldStatus = usePatientFieldDisabled({
    patientId,
    fieldName: 'REFERRER'
  });
  const updateServerPatientCodeIdField = useMutateServerPatientField();
  const updateSupabasePatientFieldStatus = useMutateSupabasePatientField();
  const watchingReferrerCodeId = watch('referrerCodeId');

  const updatedPatient = useShareUpdatedPatient((state) =>
    state.updates.get('REFERRER')?.get(patientId ?? '')
  ) as FieldValues;
  //RT UPDATE
  React.useEffect(() => {
    if (!patientId || !updatedPatient) return;
    const validValues = patientInputFieldSchemas.referrer
      .strip()
      .parse(updatedPatient);
    const { referrerId, referrerName, referrerCodeId, referrerEtcName } =
      validValues;

    const validatedReferrerName = referrerName ?? referrerEtcName;
    setValue('referrerId', referrerId);
    setValue('referrerCodeId', referrerCodeId);
    setTimeout(() => {
      setValue('referrerName', validatedReferrerName);
    });
    clearShareUpdatedPatient('REFERRER', patientId);
  }, [updatedPatient, patientId, setValue]);

  const [isFocus, setIsFocus] = React.useState(false);

  // conditional reset
  // referrerCodeId가 50 | 51 일 때 referrerId를 보여준다. 그외는 referrerName을 보여준다.
  // reffererId || referrerName을 보여줄 때마다 각 값을 defaultValue로 설정한다.
  React.useEffect(() => {
    // if (!formState.dirtyFields.referrerCodeId) return;
    if (watchingReferrerCodeId === '50') {
      setValue('referrerName', '');
      clearErrors('referrerName');
      return;
    } else {
      setValue('referrerId', '');
      setValue('referrerName', '');
      clearErrors('referrerName');

      if (watchingReferrerCodeId === '54') {
        setValue('referrerName', '개인');
      }
    }
  }, [watchingReferrerCodeId, clearErrors, setValue]);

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
      )
        updateSupabasePatientFieldStatus.mutate({
          hospitalId: fieldStatus.hospitalId,
          patientId,
          inputFieldId: 'REFERRER',
          status: STATUS.DONE,
          updater_id: fieldStatus.currentUser,
          updater_name: fieldStatus.updaterName ?? null
        });
    };
  }, [isFocus, fieldStatus.status]);

  const handleFocus = () => {
    if (!patientId || !fieldStatus.hospitalId) return;

    if (isFocus) return;
    updateSupabasePatientFieldStatus.mutate(
      {
        hospitalId: fieldStatus.hospitalId,
        patientId,
        inputFieldId: 'REFERRER',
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

    if (!isFocus) return;
    setIsFocus(false);

    resetField('referrerId');
    resetField('referrerCodeId');
    resetField('referrerName');
  };

  const handleSubmit = () => {
    if (!patientId || !fieldStatus.hospitalId) return;
    updateServerPatientCodeIdField.mutate(
      {
        endPoint: 'referrer',
        data: {
          id: patientId,
          referrerCodeId: getValues('referrerCodeId'),
          referrerId: getValues('referrerId'),
          referrerName: getValues('referrerName')
        },
        field: {
          hospitalId: fieldStatus.hospitalId,
          inputFieldId: 'REFERRER',
          patientId,
          status: STATUS.EDIT,
          updater_id: fieldStatus.currentUser,
          updater_name: fieldStatus.updaterName ?? null
        }
      },
      {
        onSettled: (_, __, variables) => {
          setIsFocus(false);
          if (!variables || !variables.field?.patientId) return;
          clearShareUpdatedPatient('REFERRER', variables.field.patientId);
        },
        onError: () => {
          resetField('referrerId');
          resetField('referrerCodeId');
          resetField('referrerName');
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

  return (
    <div
      className={cn(
        'flex flex-col items-center z-50 relative',
        editingByME && '',
        editingByOther && ' pointer-events-none',
        className
      )}
      onFocus={handleFocus}
      onBlur={(e) => {
        const nextFocusTarget = e.relatedTarget as HTMLElement | null;
        const currentTarget = e.currentTarget;
        const isInReferrerRadioGroup = nextFocusTarget?.closest(
          '[data-referrer-radio-group]'
        );
        if (
          (nextFocusTarget &&
            (currentTarget.contains(nextFocusTarget) ||
              nextFocusTarget.closest(
                '[data-role="hospital-popover-contents"]'
              ))) || // Popover 내부
          nextFocusTarget?.closest('[data-state="open]') ||
          isInReferrerRadioGroup
        ) {
          return;
        }
        handleBlur();
      }}
      tabIndex={-1} // div도 focus 받을 수 있도록
      {...props}>
      {editingByOther && (
        <div className='text-xs absolute -top-4 left-0 z-50 w-fit truncate'>
          <Badge className='bg-yellow-500 p-0 px-1 text-black '>
            {fieldStatus.updaterName ?? '익명 사용자'}
          </Badge>
        </div>
      )}
      <div className='z-30 group relative'>
        <PatientHospitalGroupField
          control={control}
          label='응급실'
          name={'referrerCodeId' as FieldPath<T>}
          disabled={isDisabled}
          options={globalState.get('referrer')?.data ?? []}
          className={
            editingByOther
              ? `dark:text-[#969696] [&>label:first-of-type]:dark:text-gray-300   
              [&_.radio]:bg-[#969696]
              [&_.radio]:border-[#969696]
              [&_.radio[data-state=checked]]:bg-[#969696]
              [&_.radio[data-state=checked]]:from-[#969696]  
              [&_.radio[data-state=checked]]:to-[#969696]
              `
              : ''
          }
        />
        <Asterisk
          size={14}
          className='absolute left-9 -top-[4px] text-[#c10000]'
        />
        {watchingReferrerCodeId === '50' && (
          <PatientHospitalPopoverField
            control={control}
            disabled={isDisabled}
            options={
              globalState.get('hospital')?.data?.emergencyHospitalList ?? []
            }
            name={'referrerId' as FieldPath<T>}
            className={cn(
              'w-full',
              editingByOther &&
                'dark:bg-[#3D3D40] dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] border border-[#dfdfe0] rounded-md dark:text-[#969696] disabled:opacity-100 ',
              editingByME &&
                'dark:bg-black dark:border-2 dark:border-stone-50 rounded-lg',
              `${control._formState.errors.referrerId?.type === 'historyChange' ? '!border-solid !border-blue-500 !opacity-100' : ''} `
            )}
            data-hospital-poppoer-wrapper
          />
        )}

        {watchingReferrerCodeId !== '50' && (
          <FormInputField
            control={control}
            disabled={isDisabled}
            name={'referrerName' as FieldPath<T>}
            className={cn(
              'flex',
              'relative',
              'ml-16 mt-6',
              '[&_p]:font-bold [&_p]:absolute [&_p]:text-[#c10000] [&_p]:left-2 [&_p]:top-[6px]',

              editingByOther &&
                '[&>input]:dark:bg-[#3D3D40] dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] border border-[#dfdfe0] rounded-md dark:text-[#969696] disabled:opacity-100',
              editingByME &&
                '[&>input]:focus-within:dark:bg-black [&>input]:focus-within:border-2 [&>input]:focus-within:border-stone-50 rounded-lg',
              `${control._formState.errors.referrerName?.type === 'historyChange' || control._formState.errors.referrerId?.type === 'historyChange' ? '[&>input]:!border-solid [&>input]:!border-blue-500 [&>input]:!opacity-100' : ''} `
            )}
          />
        )}
        {/* 내가편집 중일때 저장 */}
        {editingByME && (
          <div className='relative'>
            <div className='absolute w-full -bottom-8 left-[64px] z-20'>
              <Button
                type='button'
                className='dark:bg-red-800 h-6 w-[334px]'
                onClick={handleSubmit}>
                <span className='dark:text-[#ffffff] text-xs font-bold tracking-tight'>
                  입력 내용 적용하기
                </span>
              </Button>
            </div>

            {/* 내가 편집중일때 전체묶음 */}
            <div className='relative' tabIndex={0}>
              <div className='edit-bg absolute -z-10 dark:bg-black dark:shadow-[inset_1px_3px_3px_rgba(0,0,0,0.4)] w-[350px] h-[147px] -bottom-10 left-14 rounded-lg'></div>
            </div>
          </div>
        )}

        {/* 다른 사용자 가 편집중 */}
        {editingByOther && (
          <div className='relative'>
            <div
              className='
            absolute w-[350px] h-[114px] -bottom-2 -right-2 -z-10
            dark:bg-[#3D3D40] dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] border border-[#dfdfe0] dark:text-[#969696] rounded-md disabled:opacity-100'></div>
          </div>
        )}
      </div>
    </div>
  );
};
