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
import { Textarea } from '@/components/ui/textarea';
import { usePatientFieldDisabled } from '@/domain/patient/hooks/use-patient-field-disabled';
import {
  patientInputFieldSchemas,
  REPLACE_EMPTY
} from '@/domain/patient/schema/patient-input-field-schema';
import { STATUS } from '@/domain/patient/schema/supabase-patient-field-schema';
import { useMutateServerPatientField } from '@/domain/patient/state/mutate/use-mutate-server-patient-update-field';
import { useMutateSupabasePatientField } from '@/domain/patient/state/mutate/use-mutate-supabase-update-field';
import { cn } from '@/lib/utils';

import { Badge } from '@/components/ui/badge';
import {
  clearShareUpdatedPatient,
  useShareUpdatedPatient
} from '@/domain/patient/state/store/use-share-updated-patient';
import { clearTokensWithLogout } from '@/global-state/store/use-global-auth-store';
import React, { HTMLAttributes } from 'react';
import { FieldPath, FieldValues, useFormContext } from 'react-hook-form';
import { FormGlobalMemoFieldProps } from '../../types/form-types';

export const PatientMemoField = <T extends FieldValues>({
  control,
  className,
  options,
  selectLable,
  textAreaLabel,
  badgeClassName,
  disabled,
  ...props
}: FormGlobalMemoFieldProps<T> &
  HTMLAttributes<HTMLDivElement> & {
    selectLable?: string;
    textAreaLabel?: string;
    badgeClassName?: string;
    disabled?: boolean;
  }) => {
  const { getValues, resetField } = useFormContext();

  const patientId = getValues('id') as string | undefined;
  const updatedPatient = useShareUpdatedPatient((state) =>
    state.updates.get('MEMO')?.get(patientId ?? '')
  );

  const updateSupabasePatientFieldStatus = useMutateSupabasePatientField();
  const updateServerPatientCodeIdField = useMutateServerPatientField();
  const fieldStatus = usePatientFieldDisabled({
    patientId,
    fieldName: 'MEMO'
  });

  const [isFocus, setIsFocus] = React.useState(false);
  //RT UPDATE
  React.useEffect(() => {
    if (!patientId || !updatedPatient) return;
    const validData = patientInputFieldSchemas['memo']
      .strip()
      .parse(updatedPatient);
    // setValue('memoCodeId', validData.memoCodeId);
    // setValue('memo', validData.memo);
    resetField('memo', {
      defaultValue: validData.memo
    });
    resetField('memoCodeId', {
      defaultValue: validData.memoCodeId
    });
    clearShareUpdatedPatient('MEMO', patientId);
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

  //update, unmount  supabase patient field status 상태변경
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
          inputFieldId: 'MEMO',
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
    console.log('focus');

    updateSupabasePatientFieldStatus.mutate(
      {
        hospitalId: fieldStatus.hospitalId,
        patientId,
        inputFieldId: 'MEMO',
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
    updateSupabasePatientFieldStatus.mutate(
      {
        hospitalId: fieldStatus.hospitalId,
        patientId,
        inputFieldId: 'MEMO',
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
  };
  const handleSubmit = () => {
    if (!patientId || !fieldStatus.hospitalId) return;
    if (!isFocus) return;
    updateServerPatientCodeIdField.mutate(
      {
        endPoint: 'memo',
        data: {
          id: patientId,
          memoCodeId: getValues('memoCodeId'),
          memo: getValues('memo')
        },

        field: {
          hospitalId: fieldStatus.hospitalId,
          inputFieldId: 'MEMO',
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
          clearShareUpdatedPatient('MEMO', variables.field.patientId);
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
        'flex flex-col gap-2 relative',
        editingByME && '',
        editingByOther && 'pointer-events-none',
        className
      )}
      onFocusCapture={handleFocus}
      onBlurCapture={(e) => {
        const nextFocusTarget = e.relatedTarget as HTMLElement | null;
        const currentTarget = e.currentTarget;

        if (
          nextFocusTarget &&
          (currentTarget.contains(nextFocusTarget) ||
            nextFocusTarget.closest('[data-role="memo-select"]'))
        ) {
          return;
        }

        handleBlur();
      }}
      tabIndex={-1}>
      {/* 분류 */}
      <div className='flex items-center gap-12 relative'>
        <FormLabel className={selectLable ? 'whitespace-nowrap' : 'hidden'}>
          {selectLable}
        </FormLabel>
        <FormField
          name={'memoCodeId' as FieldPath<T>}
          control={control}
          render={({ field }) => {
            /**
         * @Debug
         * 기존 Select의 DefaultValue를 넣었지만 ui update를 위해서 사용하지 않음
         * 혹시나 에러시 defaultValue를 사용해볼것
         * 
         * const defaultValue = options?.find(
              (f) => f.id === Number(field.value)
            );
        );
         */

            return (
              <FormItem
                className={cn(
                  'flex space-y-0 w-full relative' //  내가 편집중일때

                  // className
                )}
                {...props}>
                {editingByOther && (
                  <div
                    className={cn(
                      'text-xs absolute -top-5 left-0 z-50 w-fit truncate',
                      badgeClassName
                    )}>
                    <Badge className='bg-yellow-500 p-0 px-1 !text-black '>
                      {fieldStatus.updaterName ?? '익명 사용자'}
                    </Badge>
                  </div>
                )}
                <Select
                  disabled={isDisabled}
                  // defaultValue={defaultValue?.id.toString()}
                  value={field.value}
                  onValueChange={field.onChange}>
                  <FormControl>
                    <SelectTrigger
                      className={cn(
                        'dark:bg-[#252526] dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_3px_#FFFFFF14]',
                        'h-8 w-[150px]',
                        'dark:text-[#969696]',
                        // 'overflow-visible',
                        'slect-memo',
                        'z-30',
                        'dark:data-[placeholder]:text-muted-foreground dark:text-white',

                        /* 내가 편집중일때 */
                        editingByME &&
                          'dark:bg-black dark:border-2 dark:border-stone-50',
                        /* 다른사람이 편집중일때 */
                        editingByOther &&
                          'dark:bg-[#3D3D40] dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] border border-[#dfdfe0] disabled:opacity-100 dark:text-[#969696]'
                      )}>
                      <SelectValue placeholder='선택' />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent
                    className='w-full flex'
                    position='popper'
                    data-role='memo-select'>
                    <SelectItem
                      key={'empty'}
                      value={REPLACE_EMPTY.REPLACE_VALUE}>
                      {REPLACE_EMPTY.REPLACE_LABEL}
                    </SelectItem>
                    {options?.map((option) => (
                      <SelectItem key={option.id} value={option.id.toString()}>
                        {option.detailCodeName}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            );
          }}
        />
      </div>

      {/* 메모 */}
      <div className='relative flex items-center w-full [&_div]:space-y-0 [&_div]:items-center [&_div]:gap-12 [&_textarea]:h-6 z-20 mt-[-2px] pb-2 '>
        <FormField
          control={control}
          name={'memo' as FieldPath<T>}
          render={({ field }) => {
            return (
              <FormItem className={cn(className)} {...props}>
                <FormLabel
                  className={
                    textAreaLabel
                      ? 'whitespace-nowrap dark:text-white text-sm '
                      : 'hidden'
                  }>
                  {textAreaLabel}
                </FormLabel>
                <FormControl>
                  <Textarea
                    {...field}
                    disabled={isDisabled}
                    value={field.value ?? ''}
                    className={cn(
                      'dark:bg-[#252526] dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_3px_#FFFFFF14] dark:text-[#969696]',
                      'resize-none overflow-y-auto',
                      'min-h-[50px]',
                      'py-1',
                      'custom-scrollbar',
                      'relative z-30',
                      'dark:data-[placeholder]:text-muted-foreground dark:text-white',
                      /* 내가 편집중일때 */
                      editingByME && 'dark:bg-black border-2 border-stone-50',
                      /* 다른사람이 편집중일때 */
                      editingByOther &&
                        'dark:bg-[#3D3D40] dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] border border-[#dfdfe0] disabled:opacity-100 dark:text-[#969696]',
                      className
                    )}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            );
          }}
        />
        {editingByME && (
          <div>
            <div className='absolute opacity-100 -top-10 right-0 z-40 edit-btn'>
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
            <div className='edit-bg absolute dark:bg-black dark:shadow-[inset_1px_3px_3px_rgba(0,0,0,0.4)] w-[360px] h-[102px] -left-3 -bottom-0 rounded-lg'></div>
          </div>
        )}
      </div>
    </div>
  );
};
