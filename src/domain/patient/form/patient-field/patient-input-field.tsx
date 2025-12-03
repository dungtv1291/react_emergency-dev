import { Badge } from '@/components/ui/badge';
import { Button, buttonVariants } from '@/components/ui/button';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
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
import { clearTokensWithLogout } from '@/global-state/store/use-global-auth-store';
import { PatientInputFieldId } from '@/global-state/types/global-realtime-store-type';
import { cn } from '@/lib/utils';
import React, { HTMLAttributes } from 'react';
import { FieldValues, useFormContext } from 'react-hook-form';
import { ZodObject } from 'zod';
import { FormInputFieldProps } from '../../types/form-types';

type FieldName = {
  inputFieldName: PatientInputFieldId;
  endPoint: keyof PatientInputFieldSchema;
};

export const PatientInputField = <T extends FieldValues>({
  inputFieldName,
  endPoint,
  control,
  name,
  label,
  className,
  placeholder,
  badgeClassName,
  disabled,
  ...props
}: FormInputFieldProps<T> &
  FieldName &
  HTMLAttributes<HTMLDivElement> & { badgeClassName?: string }) => {
  const { getValues, resetField } = useFormContext();
  const patientId = getValues('id') as string | undefined;
  const updatedPatient = useShareUpdatedPatient((state) =>
    state.updates.get(inputFieldName)?.get(patientId ?? '')
  ) as FieldValues;
  const updateSupabasePatientFieldStatus = useMutateSupabasePatientField();
  const updateServerPatientField = useMutateServerPatientField();
  const fieldStatus = usePatientFieldDisabled({
    patientId,
    fieldName: inputFieldName
  });

  const [isFocus, setIsFocus] = React.useState(false);

  React.useEffect(() => {
    if (!updatedPatient || !patientId) return;
    const schema = patientInputFieldSchemas[endPoint];
    if (schema instanceof ZodObject) {
      const validatedValue = schema
        .strip()
        .parse(updatedPatient) as FieldValues;
      // setValue(name, validatedValue[name]);
      resetField(name, {
        defaultValue: validatedValue[name] ?? ''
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
          inputFieldId: inputFieldName,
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

    updateSupabasePatientFieldStatus.mutate(
      {
        hospitalId: fieldStatus.hospitalId,
        patientId,
        inputFieldId: inputFieldName,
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

    updateServerPatientField.mutate(
      {
        endPoint,
        data: {
          id: patientId,
          [endPoint]: getValues(name)
        },
        field: {
          hospitalId: fieldStatus.hospitalId,
          patientId,
          inputFieldId: inputFieldName,
          status: STATUS.EDIT,
          updater_id: fieldStatus.currentUser,
          updater_name: fieldStatus.updaterName ?? null
        }
      },
      {
        onSettled: (_, __, variables) => {
          setIsFocus(false);
          if (!variables || !variables.field?.patientId) return;
          clearShareUpdatedPatient(inputFieldName, variables.field.patientId);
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
  if (updateServerPatientField.error) {
    return (
      <div>
        <div className={buttonVariants({ variant: 'destructive' })}>
          에러 발생
        </div>
        <Button onClick={() => updateServerPatientField.reset()}>reset</Button>
        <Button onClick={() => clearTokensWithLogout()}>재 로그인</Button>
      </div>
    );
  }
  return (
    <div className='relative'>
      <FormField
        control={control}
        name={name}
        render={({ field }) => (
          <FormItem
            onFocus={handleFocus}
            onBlur={handleBlur}
            className={cn(
              'grid grid-cols-[auto,1fr] gap-3 h-fit items-center',
              'w-full [&_label]:w-[84px]',
              'space-y-0 p-0',
              'dark:text-gray-300',
              `${editingByME ? '' : ''} ${editingByOther ? 'pointer-events-none' : ''}`,
              className
            )}
            {...props}>
            {label && (
              <FormLabel
                className={`${label ? '' : 'hidden'} dark:text-gray-300`}>
                {label}
              </FormLabel>
            )}

            <FormControl>
              <Input
                {...field}
                disabled={isDisabled}
                value={field.value}
                placeholder={placeholder}
                className={cn(
                  'dark:bg-[#252526] dark:shadow-[inset_0px_2px_3px_#00000050,0px_0px_2px_#FFFFFF29] h-8 dark:text-gray-300',
                  'disabled:opacity-50 disabled:bg[#eeeeee]',
                  // 내가 편집중일때
                  'flex flex-row items-center',
                  `${editingByME && 'dark:bg-black border-2 border-stone-50'}`,
                  `${editingByOther && 'dark:bg-[#3D3D40] dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] border border-[#dfdfe0] disabled:opacity-100 dark:text-[#969696]'}`,
                  className
                )}
              />
            </FormControl>

            {editingByOther && (
              <div
                className={cn(
                  'text-xs absolute -top-3 left-0 z-50 w-fit truncate',
                  badgeClassName
                )}>
                <Badge className='bg-yellow-500 p-0 px-1.5 !text-black '>
                  {fieldStatus.updaterName ?? '익명 사용자'}
                </Badge>
              </div>
            )}

            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
};
