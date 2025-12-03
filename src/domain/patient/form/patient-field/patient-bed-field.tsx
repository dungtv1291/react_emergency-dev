import { Badge } from '@/components/ui/badge';
import { DialogDescription, DialogHeader } from '@/components/ui/dialog';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';

import { BedListPatientSchema } from '@/domain/bed/schema/bedList-schema';
import { usePatientFieldDisabled } from '@/domain/patient/hooks/use-patient-field-disabled';
import { STATUS } from '@/domain/patient/schema/supabase-patient-field-schema';
import { useMutateSupabasePatientField } from '@/domain/patient/state/mutate/use-mutate-supabase-update-field';
import {
  clearShareUpdatedPatient,
  useShareUpdatedPatient
} from '@/domain/patient/state/store/use-share-updated-patient';
import { openGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import { cn } from '@/lib/utils';
import BedDialog from '@/pages/patient/dialog/bed-select-dialog/patientPage-bed-select-dialog';
import React, { HTMLAttributes } from 'react';
import { FieldPath, FieldValues, useFormContext } from 'react-hook-form';
import { FormGlobalBedFieldProps } from '../../types/form-types';

export const PatientBedField = <T extends FieldValues>({
  control,
  label,
  className,
  placeholder,
  disabled,
  ...props
}: FormGlobalBedFieldProps<T> & HTMLAttributes<HTMLInputElement>) => {
  const { getValues, setValue, resetField } = useFormContext();
  const patientId = getValues('id') as string | undefined;

  const updateSupabasePatientFieldStatus = useMutateSupabasePatientField();

  const updatedPatient = useShareUpdatedPatient((state) =>
    state.updates.get('BED_ID')?.get(patientId ?? '')
  ) as FieldValues;

  const fieldStatus = usePatientFieldDisabled({
    patientId,
    fieldName: 'BED_ID'
  });

  const [isFocus, setIsFocus] = React.useState(false);

  React.useEffect(() => {
    if (!updatedPatient || !patientId) return;
    resetField('bedId', {
      defaultValue: {
        bedId: updatedPatient.bedId,
        bedName: updatedPatient.bedName,
        zoneName: updatedPatient.zoneName
      }
    });
    clearShareUpdatedPatient('BED_ID', patientId);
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

  const openDialogBedManagement = () => {
    openGlobalDialog(BedDialog, {
      bedId: getValues('bedId').bedId,
      patientId: patientId,
      hospitalId: fieldStatus.hospitalId,
      updater_id: fieldStatus.currentUser,
      updater_name: fieldStatus.updaterName ?? null,
      onSelectedBed: (isFocus?: boolean, bed?: BedListPatientSchema | null) => {
        setValue('bedId', {
          bedId: bed?.bedId ?? null,
          bedName: bed?.bedName ?? null,
          zoneName: bed?.zoneName ?? null
        });

        setIsFocus(isFocus ?? false); // 포커스 해제
      },

      dialogContentProps: {
        className:
          'max-h-[96dvh] h-fit flex flex-col gap-2 !pb-1 overflow-auto min-w-[550px] max-w-fit custom-scrollbar p-4 [&>button]:bg-[#CCCCCC] [&>button]:opacity-20 [&>button]:rounded-full [&>button]:w-5 [&>button]:h-5 [&>button]:text-black'
      },

      customHeader: (
        <DialogHeader className='space-y-0 block'>
          <DialogDescription className='dark:text-gray-300'>
            병상이동현황
          </DialogDescription>
        </DialogHeader>
      )
    });

    // edit 상태일 때
    if (!patientId || !fieldStatus.hospitalId) return;
    if (isFocus) return;
    updateSupabasePatientFieldStatus.mutate(
      {
        patientId: patientId,
        inputFieldId: 'BED_ID',
        status: STATUS.EDIT,
        hospitalId: fieldStatus.hospitalId,
        updater_id: fieldStatus.currentUser,
        updater_name: fieldStatus.updaterName ?? null
      },
      {
        onSettled: (_, __) => {
          setIsFocus(true); // 포커스 해제
        }
      }
    );
  };
  // 실시간으로 disabled 상태 계산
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
    <FormField
      control={control}
      name={'bedId' as FieldPath<T>}
      render={({ field }) => {
        const value = field.value.bedId
          ? `${field.value.zoneName}${field.value.bedName}`
          : '';
        // 포커스 상태일 때만 bedIdFieldStatus.disabled를 반영

        //병상 input
        return (
          <FormItem
            className={cn(
              'flex items-center gap-4 relative',
              // 내가 편집중일 때
              `${isFocus && !fieldStatus.disabled ? '' : ''}`,
              // 다른 사람이 편집중일 때
              `${isFocus && fieldStatus.disabled ? 'pointer-events-none' : ''}`,
              className
            )}
            {...props}>
            {editingByOther && (
              <div className='text-xs absolute -top-1 -left-0 z-50 w-fit truncate'>
                <Badge className='bg-yellow-500 p-0 px-1 !text-black '>
                  {fieldStatus.updaterName ?? '익명 사용자'}
                </Badge>
              </div>
            )}
            <FormLabel
              className={`${label ? '' : 'hidden'} dark:text-gray-300`}>
              {label}
            </FormLabel>

            <FormControl>
              <Input
                readOnly
                tabIndex={-1}
                aria-hidden={true}
                {...field}
                disabled={isDisabled} // 포커스 시에만 반영, 기본값 false
                onFocus={openDialogBedManagement}
                className={cn(
                  'dark:bg-[#252526] dark:shadow-[inset_0px_2px_3px_#00000050,0px_0px_2px_#FFFFFF29] h-8 dark:text-gray-300',
                  'h-8 ',

                  // 내가 편집중일 때
                  `${editingByME ? 'dark:bg-black border-2 border-stone-50' : ''}`,

                  // 다른 사람이 편집중일 때
                  `${
                    editingByOther
                      ? 'dark:bg-[#3D3D40] dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] border border-[#dfdfe0] rounded-md dark:text-[#969696]disabled:opacity-100'
                      : ''
                  }`,

                  `${control._formState.errors.bedId?.type === 'historyChange' ? 'border-blue-500 !opacity-100' : ''} `
                )}
                value={value}
                placeholder={placeholder}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        );
      }}
    />
  );
};
