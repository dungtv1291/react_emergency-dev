import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import React, { HTMLAttributes } from 'react';

import { PatientInputFieldId } from '@/global-state/types/global-realtime-store-type';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { usePatientFieldDisabled } from '@/domain/patient/hooks/use-patient-field-disabled';
import {
  PatientInputFieldSchema,
  patientInputFieldSchemas
} from '@/domain/patient/schema/patient-input-field-schema';
import { STATUS } from '@/domain/patient/schema/supabase-patient-field-schema';
import { useMutateServerPatientField } from '@/domain/patient/state/mutate/use-mutate-server-patient-update-field';
import { useMutateSupabasePatientField } from '@/domain/patient/state/mutate/use-mutate-supabase-update-field';
import {
  clearShareUpdatedPatient,
  useShareUpdatedPatient
} from '@/domain/patient/state/store/use-share-updated-patient';
import { cn } from '@/lib/utils';
import { FieldValues, useFormContext } from 'react-hook-form';
import { ZodObject } from 'zod';
import { FormInputFieldProps } from '../../types/form-types';

type FieldName = {
  inputFieldName: PatientInputFieldId;
  endPoint: keyof PatientInputFieldSchema;
};

export const PatientReferralReasonField = <T extends FieldValues>({
  control,
  label,
  className,
  name,
  placeholder,
  endPoint,
  inputFieldName,
  disabled,
  ...props
}: FormInputFieldProps<T> & FieldName & HTMLAttributes<HTMLDivElement>) => {
  const { getValues, trigger, clearErrors, resetField } = useFormContext();
  const patientId = getValues('id') as string | undefined;
  const updatedPatient = useShareUpdatedPatient((state) =>
    state.updates.get('REFERRAL_REASON')?.get(patientId ?? '')
  ) as FieldValues;
  const updateSupabasePatientFieldStatus = useMutateSupabasePatientField();
  const updateServerPatientField = useMutateServerPatientField();
  const fieldStatus = usePatientFieldDisabled({
    patientId,
    fieldName: 'REFERRAL_REASON'
  });

  const [isFocus, setIsFocus] = React.useState(false);
  //RT UPDATE
  React.useEffect(() => {
    if (!updatedPatient || !fieldStatus.hospitalId || !patientId) return;
    const schema = patientInputFieldSchemas['referralReason'];
    if (schema instanceof ZodObject) {
      const validatedValue = schema
        .strip()
        .parse(updatedPatient) as FieldValues;
      //setValue('referralReason', validatedValue['referralReason']);
      resetField('referralReason', {
        defaultValue: validatedValue['referralReason']
      });
    }
    clearShareUpdatedPatient('REFERRAL_REASON', patientId);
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
          hospitalId: fieldStatus.hospitalId,
          patientId,
          inputFieldId: 'REFERRAL_REASON',
          status: STATUS.DONE,
          updater_id: fieldStatus.currentUser,
          updater_name: fieldStatus.updaterName ?? null
        });
      }
    };
  }, [isFocus, fieldStatus.status]);
  const handleFocus = () => {
    if (!patientId || !fieldStatus.hospitalId) return;
    if (isFocus) return;
    clearErrors('referralReason');
    updateSupabasePatientFieldStatus.mutate(
      {
        hospitalId: fieldStatus.hospitalId,
        patientId,
        inputFieldId: 'REFERRAL_REASON',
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
  const handleSubmit = async () => {
    if (!patientId || !fieldStatus.hospitalId) return;
    if (!isFocus) return;

    const isValid = await trigger('referralReason');

    if (!isValid) return setIsFocus(false);

    const referralReason = getValues('referralReason');
    updateServerPatientField.mutate(
      {
        endPoint: endPoint,
        data: { id: patientId, referralReason },
        field: {
          hospitalId: fieldStatus.hospitalId,
          inputFieldId: 'REFERRAL_REASON',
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
          clearShareUpdatedPatient(
            'REFERRAL_REASON',
            variables.field.patientId
          );
        }
      }
    );
  };
  const handleBlur = (e: React.FocusEvent<HTMLElement>) => {
    if (!patientId || !fieldStatus.hospitalId) return;
    if (!isFocus) return;

    // Check if the related target is the save button
    const relatedTarget = e.relatedTarget as HTMLElement;
    if (relatedTarget?.closest('.edit-btn')) return;

    setIsFocus(false);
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
      onBlur={handleBlur}
      onFocus={handleFocus}
      className={cn(
        'flex flex-col gap-2',
        editingByME && '',
        editingByOther && 'pointer-events-none',
        className
      )}>
      <div className='relative'>
        {editingByOther && (
          <div className='text-xs absolute left-0 z-50 w-fit truncate'>
            <Badge className='bg-yellow-500 p-0 px-1 !text-black '>
              {fieldStatus.updaterName ?? '익명 사용자'}
            </Badge>
          </div>
        )}
        <FormField
          control={control}
          name={name}
          render={({ field, formState }) => {
            return (
              <FormItem
                className={cn(
                  'grid grid-cols-[auto,1fr] gap-2 items-center',
                  'w-full h-5',
                  '[&_label]:w-5.25',
                  'space-y-0 p-0',

                  `${editingByME && ''}`,
                  className
                )}
                {...props}>
                <FormLabel
                  className={cn(
                    `${label ? '' : 'hidden'}dark:text-gray-300`,
                    formState.errors.referralReason &&
                      formState.errors.referralReason.type !==
                        'historyChange' &&
                      '!text-red-600'
                  )}>
                  {label}
                </FormLabel>
                <FormControl>
                  <Textarea
                    {...field}
                    disabled={isDisabled || disabled}
                    value={field.value}
                    placeholder={placeholder}
                    className={cn(
                      'dark:bg-[#252526] dark:shadow-[inset_0px_2px_3px_#00000050,0px_0px_2px_#FFFFFF29] min-h-11 py-1 pointer-events-auto disabled:opacity-50',
                      'leading-10',
                      'overflow-y-auto resize-none',
                      // 'z-50',
                      'relative',
                      'dark:text-gray-300',
                      `${editingByME && 'dark:bg-black border-2 border-stone-50 z-50'}`,
                      `${editingByOther && 'dark:bg-[#3D3D40] dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] border border-[#dfdfe0] disabled:opacity-100 dark:text-[#969696]'}`
                    )}
                  />
                </FormControl>

                <FormMessage className='px-2 z-50' />
              </FormItem>
            );
          }}
        />
        {editingByME && (
          <div>
            <div className=' opacity-100 absolute right-0 -bottom-8 z-40 edit-btn'>
              <Button
                type='button'
                className='dark:bg-red-800 h-6 w-full'
                onClick={handleSubmit}>
                <span className='dark:text-[#ffffff] text-xs font-bold tracking-tight'>
                  입력 내용 적용하기
                </span>
              </Button>
            </div>
            {/* 내가 편집중일때 전체묶음 */}
            <div className='w-[820px] edit-bg absolute z-30 dark:bg-black dark:shadow-[inset_1px_3px_3px_rgba(0,0,0,0.4)] h-[120px] -right-2 -bottom-10 rounded-lg'></div>
          </div>
        )}
      </div>
    </div>
  );
};
