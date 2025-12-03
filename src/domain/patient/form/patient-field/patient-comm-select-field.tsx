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
  PatientInputFieldSchema,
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
import { PatientInputFieldId } from '@/global-state/types/global-realtime-store-type';
import { cn } from '@/lib/utils';
import React, { HTMLAttributes } from 'react';
import { FieldValue, FieldValues, useFormContext } from 'react-hook-form';

import { Badge } from '@/components/ui/badge';
import { ZodObject } from 'zod';
import { FormGlobalCommonSelectFieldProps } from '../../types/form-types';

type FieldName = {
  inputFieldName: PatientInputFieldId;
  endPoint: keyof PatientInputFieldSchema;
};

export const PatientCommSelectField = <T extends FieldValues>({
  options,
  control,
  name,
  label,
  className,
  inputFieldName,
  endPoint,
  placeholder,
  badgeClassName,
  disabled,
  ...props
}: FormGlobalCommonSelectFieldProps<T> &
  HTMLAttributes<HTMLDivElement> &
  FieldName & { badgeClassName?: string }) => {
  const { getValues, resetField } = useFormContext();
  const patientId = getValues('id') as string | undefined;
  const updatedPatient = useShareUpdatedPatient((state) =>
    state.updates.get(inputFieldName)?.get(patientId ?? '')
  ) as FieldValue<T>;

  const updateSupabasePatientFieldStatus = useMutateSupabasePatientField();
  const updateServerPatientCodeIdField = useMutateServerPatientField();
  const fieldStatus = usePatientFieldDisabled({
    patientId,
    fieldName: inputFieldName
  });

  const [isFocus, setIsFocus] = React.useState(false);

  //RT UPDATE
  React.useEffect(() => {
    if (!patientId || !updatedPatient) return;

    /**
     * @Important
     * updatedPatient[name] 값은 null | number인데 그대로 setValue안에 넣으면 무한 렌더링이 일어난다. 이유는 string으로 select value는 string | undefined만 받기 때문이기에 변환 해줘야 한다. 그래서 convertToInputFieldValue 함수를 사용해서 변환해준다. 아래의 코드를 보면 EMPTY.REPLACE_VALUE를 넣어주는데 이 값은 updatedPatient[name]값 이 null일 경우가 있기 때문에 변환해줘야 한다.
     */
    const schema = patientInputFieldSchemas[endPoint];
    if (schema instanceof ZodObject) {
      const validatedValue = schema
        .strip()
        .parse(updatedPatient) as FieldValues;
      resetField(name, {
        keepDirty: false,
        defaultValue: validatedValue[name] ?? REPLACE_EMPTY.REPLACE_VALUE
      });
      clearShareUpdatedPatient(inputFieldName, patientId);
    }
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
      name={name}
      control={control}
      render={({ field, formState }) => {
        const handleOpenChange = (isOpen: boolean) => {
          if (!patientId) return;
          return updateSupabasePatientFieldStatus.mutate(
            {
              hospitalId: fieldStatus.hospitalId as string,
              patientId: patientId as string,
              inputFieldId: inputFieldName,
              status: isOpen ? STATUS.EDIT : STATUS.DONE,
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
        const handleValueChange = (value: string) => {
          if (!patientId) return;
          const isDirtyField =
            formState.defaultValues?.[name] ??
            REPLACE_EMPTY.REPLACE_VALUE !== value;
          if (isDirtyField) {
            return updateServerPatientCodeIdField.mutate(
              {
                /**
                 * @Important
                 * getValues의 값은 'N/A' | string이지만 mutate안의 스키마에서 서버로 보낼 값으로 변경하니까 신경쓰지 않아도 된다.
                 */
                endPoint: endPoint,
                data: {
                  [name]: getValues(name),
                  id: patientId as string
                },
                field: {
                  hospitalId: fieldStatus.hospitalId as string,
                  patientId: patientId as string,
                  inputFieldId: inputFieldName,
                  status: STATUS.EDIT,
                  updater_id: fieldStatus.currentUser,
                  updater_name: fieldStatus.updaterName ?? null
                }
              }
              // {
              //   onSettled: (_, __) => {
              //     updateSupabasePatientFieldStatus.mutate(
              //       {
              //         hospitalId: fieldStatus.hospitalId as string,
              //         patientId: patientId as string,
              //         inputFieldId: inputFieldName,
              //         status: STATUS.DONE,
              //         updater_id: fieldStatus.currentUser,
              //         updater_name: fieldStatus.updaterName ?? null
              //       },
              //       {
              //         onSettled: () => {
              //           setIsFocus(false);
              //         }
              //       }
              //     );
              //   }
              // }
            );
          }
        };

        return (
          // 성별 ,초진여부 ,의식상태
          <FormItem
            className={cn(
              'grid grid-cols-[auto,1fr] items-center relative justify-between gap-3.5', // 라벨 widht 값을 지정해서 input 전체 width 값 자동조절
              'space-y-0 w-full',
              '[&_label]:w-[84px]', //환자등록 라벨 기준 width값 지정

              className
            )}
            {...props}>
            <FormLabel className={`${label ? 'dark:text-gray-300' : 'hidden'}`}>
              {label}
            </FormLabel>

            {editingByOther && (
              <div
                data-editing-by-other
                className={cn(
                  'text-xs absolute -top-4 left-0 z-50 w-fit truncate',
                  badgeClassName
                )}>
                <Badge className='bg-yellow-500 p-0 px-1 !text-black '>
                  {fieldStatus.updaterName ?? '익명 사용자'}
                </Badge>
              </div>
            )}
            <Select
              disabled={isDisabled}
              onOpenChange={(isOpen) => {
                if (!patientId || !fieldStatus.hospitalId) return;
                handleOpenChange(isOpen);
              }}
              onValueChange={(value: string) => {
                field.onChange(value as FieldValue<T>);
                handleValueChange(value);
              }}
              // defaultValue={control._defaultValues[name]}
              value={field.value}>
              <FormControl>
                <SelectTrigger
                  className={cn(
                    'dark:bg-[#252526] dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_3px_#FFFFFF14]',
                    'dark:data-[state=open]:border-stone-50',
                    'select-trigger' /* 클랙스추가 */,
                    'w-full h-8',
                    'dark:text-[#969696]',
                    'dark:data-[placeholder]:text-muted-foreground dark:text-gray-300',

                    // 내가 편집중일때
                    editingByME &&
                      'dark:bg-black dark:border-2 dark:border-stone-50',
                    /* 다른사람이 편집중 일때 */
                    editingByOther &&
                      'dark:bg-[#3D3D40] dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] border border-[#dfdfe0] pointer-events-none dark:text-[#969696] disabled:opacity-100'
                  )}>
                  <SelectValue placeholder='선택' />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                <SelectItem key={'empty'} value={REPLACE_EMPTY.REPLACE_VALUE}>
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
  );
};
