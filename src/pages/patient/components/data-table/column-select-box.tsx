import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { usePatientFieldDisabled } from '@/domain/patient/hooks/use-patient-field-disabled';
import {
  PatientInputFieldSchema,
  PatientOutputFieldSchema,
  REPLACE_EMPTY
} from '@/domain/patient/schema/patient-input-field-schema';
import { STATUS } from '@/domain/patient/schema/supabase-patient-field-schema';
import { useMutateServerPatientField } from '@/domain/patient/state/mutate/use-mutate-server-patient-update-field';

import { useMutateSupabasePatientField } from '@/domain/patient/state/mutate/use-mutate-supabase-update-field';
import { clearShareUpdatedPatient } from '@/domain/patient/state/store/use-share-updated-patient';
import { ResponseGlobalCommListSchema } from '@/global-schema/global-comm-list/globalcomm-list-schema';
import { PatientInputFieldId } from '@/global-state/types/global-realtime-store-type';
import { cn } from '@/lib/utils';
import React from 'react';
import { z } from 'zod';

type DefaultValueType<T extends keyof PatientInputFieldSchema> =
  T extends 'referCode'
    ? number | null
    : T extends 'severityCode'
      ? number | null
      : T extends 'locationCode'
        ? number | null
        : T extends 'location'
          ? string
          : T extends 'department'
            ? string
            : never;
interface ColumnSelectBoxProps {
  hospitalId: string | null;
  options: ResponseGlobalCommListSchema;
  defaultValue: DefaultValueType<keyof PatientOutputFieldSchema>;
  endPoint: keyof PatientInputFieldSchema;
  patientId: string | null;
  inputFieldName: PatientInputFieldId;
  name: 'locationCodeId' | 'severityCodeId' | 'referCodeId';
}
const validSchema = z.object({
  hospitalId: z.string(),
  patientId: z.string()
});
export const ColumnSelectBox = ({
  options,
  defaultValue,
  endPoint,
  patientId,
  hospitalId,
  inputFieldName,
  name
}: ColumnSelectBoxProps) => {
  const validatedBaseData = validSchema.parse({ hospitalId, patientId });
  const updateSupabasePatientFieldStatus = useMutateSupabasePatientField();
  const fieldStatus = usePatientFieldDisabled({
    patientId,
    fieldName: inputFieldName
  });

  const updateServerPatientCodeIdField = useMutateServerPatientField();
  const [initialValue, setInitialValue] = React.useState<string>(
    defaultValue ? String(defaultValue) : REPLACE_EMPTY.REPLACE_VALUE
  );
  const [value, setValue] = React.useState<string>(
    defaultValue ? String(defaultValue) : REPLACE_EMPTY.REPLACE_VALUE
  );

  // update initalValue
  //@todo custom Hook 만들기
  React.useEffect(() => {
    setInitialValue(
      defaultValue ? String(defaultValue) : REPLACE_EMPTY.REPLACE_VALUE
    );
  }, [defaultValue]);

  const handleValueChange = (isOpen: boolean) => {
    if (isOpen) {
      return updateSupabasePatientFieldStatus.mutate(
        {
          hospitalId: validatedBaseData.hospitalId,
          patientId: patientId,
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
    }
    const isDirtyField =
      value?.toString() !==
      (defaultValue ? defaultValue?.toString() : REPLACE_EMPTY.REPLACE_VALUE);

    console.dir(
      {
        value,
        defaultValue,
        isDirtyField,
        changedValue: options.find((f) => f.id.toString() === value)
      },
      'debug'
    );

    if (!isOpen) {
      if (isDirtyField) {
        return updateServerPatientCodeIdField.mutate(
          {
            endPoint: endPoint,
            data: {
              [name]: value,
              id: validatedBaseData.patientId
            },
            field: {
              hospitalId: validatedBaseData.hospitalId,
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

              updateSupabasePatientFieldStatus.mutate(
                {
                  hospitalId: validatedBaseData.hospitalId,
                  patientId: patientId,
                  inputFieldId: inputFieldName,
                  status: STATUS.DONE,
                  updater_id: fieldStatus.currentUser,
                  updater_name: fieldStatus.updaterName ?? null
                },
                {
                  onSettled: (_, __, variables) => {
                    if (!variables || !variables.patientId) return;
                    clearShareUpdatedPatient(
                      inputFieldName,
                      variables.patientId
                    );
                  }
                }
              );
            }
          }
        );
      } else {
        return updateSupabasePatientFieldStatus.mutate({
          hospitalId: validatedBaseData.hospitalId,
          patientId: patientId,
          inputFieldId: inputFieldName,
          status: STATUS.DONE,
          updater_id: fieldStatus.currentUser,
          updater_name: fieldStatus.updaterName ?? null
        });
      }
    }
  };
  const [isFocus, setIsFocus] = React.useState(false);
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
    validatedBaseData.patientId && isFocus ? fieldStatus.disabled : false;
  {
    /* 내가 편집중 */
  }
  const editingByME =
    validatedBaseData.patientId && isFocus && !fieldStatus.disabled;
  {
    /* 다른사람이 편집중 */
  }
  const editingByOther =
    validatedBaseData.patientId && isFocus && fieldStatus.disabled;
  return (
    <div
      className={cn(
        '[&_button]:px-1 [&_button]:w-[64px] [&_button]:justify-end [&_button]:gap-3 [&_button]:shadow-none'
      )}>
      <Select
        disabled={isDisabled}
        defaultValue={initialValue}
        value={value}
        onOpenChange={(isOpen) => {
          if (!validatedBaseData.patientId) return;
          handleValueChange(isOpen);
          // if (isOpen) {
          //   updateSupabasePatientFieldStatus.mutate(
          //     {
          //       hospitalId: validatedBaseData.hospitalId,
          //       patientId: patientId,
          //       inputFieldId: inputFieldName,
          //       status: STATUS.EDIT,
          //       updater_id: fieldStatus.currentUser
          //     },
          //     {
          //       onSettled: () => {
          //         setIsFocus(true);
          //       }
          //     }
          //   );
          // }

          // if (!isOpen) {
          // updateSupabasePatientFieldStatus.mutate({
          //   hospitalId: validatedBaseData.hospitalId,
          //   patientId: patientId,
          //   inputFieldId: inputFieldName,
          //   status: STATUS.DONE,
          //   updater_id: fieldStatus.currentUser
          // });
          // updateServerPatientCodeIdField.mutate(
          //   {
          //     endPoint: endPoint,
          //     data: {
          //       [name]: value,
          //       id: validatedBaseData.patientId
          //     },
          //     field: {
          //       hospitalId: validatedBaseData.hospitalId,
          //       patientId,
          //       inputFieldId: inputFieldName,
          //       status: STATUS.EDIT,
          //       updater_id: fieldStatus.currentUser
          //     }
          //   },
          //   {
          //     onSettled: (_, __, variables) => {
          //       setIsFocus(false);
          //       if (!variables || !variables.field?.patientId) return;
          //       clearShareUpdatedPatient(
          //         inputFieldName,
          //         variables.field.patientId
          //       );
          //       updateSupabasePatientFieldStatus.mutate({
          //         hospitalId: validatedBaseData.hospitalId,
          //         patientId: patientId,
          //         inputFieldId: inputFieldName,
          //         status: STATUS.DONE,
          //         updater_id: fieldStatus.currentUser
          //       });
          //     }
          //   }
          // );
          //}
        }}
        onValueChange={(value: string) => {
          setValue(value);
          // updateServerPatientCodeIdField.mutate(
          //   {
          //     endPoint: endPoint,
          //     data: {
          //       [name]: value,
          //       id: validatedBaseData.patientId
          //     },
          //     field: {
          //       hospitalId: validatedBaseData.hospitalId,
          //       patientId,
          //       inputFieldId: inputFieldName,
          //       status: STATUS.EDIT,
          //       updater_id: fieldStatus.currentUser
          //     }
          //   },
          //   {
          //     onSettled: (_, __, variables) => {
          //       setIsFocus(false);

          //       if (!variables || !variables.field?.patientId) return;
          //       clearShareUpdatedPatient(
          //         inputFieldName,
          //         variables.field.patientId
          //       );
          //       updateSupabasePatientFieldStatus.mutate({
          //         hospitalId: validatedBaseData.hospitalId,
          //         patientId: patientId,
          //         inputFieldId: inputFieldName,
          //         status: STATUS.DONE,
          //         updater_id: fieldStatus.currentUser
          //       });
          //     }
          //   }
          // );
          // updateServerPatientCodeIdField.mutate(
          //   {
          //     endPoint: endPoint,
          //     data: {
          //       [name]: value,
          //       id: validatedBaseData.patientId
          //     },
          //     field: {
          //       hospitalId: validatedBaseData.hospitalId,
          //       patientId,
          //       inputFieldId: inputFieldName,
          //       status: STATUS.EDIT,
          //       updater_id: fieldStatus.currentUser
          //     }
          //   },
          //   {
          //     onSettled: (_, __, variables) => {
          //       setIsFocus(false);

          //       if (!variables || !variables.field?.patientId) return;
          //       clearShareUpdatedPatient(
          //         inputFieldName,
          //         variables.field.patientId
          //       );
          //     }
          //   }
          // );
        }}>
        <SelectTrigger
          disabled={isDisabled}
          className={cn(
            'bg-transparent justify-between gap-1 items-center',
            'border border-transparent', // 기본 보더색상 없애기 , 편집중 다른사람이 편집중일때 보더 색상 나오게 하기
            // 내가 편집중일때
            editingByME && 'dark:bg-black border-2 border-stone-50',
            // 다른사용자 편집중일때
            editingByOther &&
              'dark:bg-[#444446] dark:shadow-[inset_0px_2px_3px_#00000029,0px_2px_2px_#FFFFFF14] border border-[#dfdfe0] dark:text-[#969696] disabled:opacity-60 pointer-events-none'
          )}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectItem key={'null'} value={REPLACE_EMPTY.REPLACE_VALUE}>
              {REPLACE_EMPTY.REPLACE_LABEL}
            </SelectItem>
            {options.map((option) => {
              return (
                option.useAt && (
                  <SelectItem key={option.id} value={String(option.id)}>
                    {option.detailCodeName}
                  </SelectItem>
                )
              );
            })}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
};
