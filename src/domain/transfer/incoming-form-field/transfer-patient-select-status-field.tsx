import {
  FormControl,
  FormField,
  FormItem,
  FormLabel
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import {
  patientInputFieldSchemas,
  REPLACE_EMPTY
} from '@/domain/patient/schema/patient-input-field-schema';
import { GlobalCommList } from '@/global-schema/global-comm-list/globalcomm-list-schema';

import { usePatientFieldDisabled } from '@/domain/patient/hooks/use-patient-field-disabled';
import { STATUS } from '@/domain/patient/schema/supabase-patient-field-schema';
import { useMutateSupabasePatientField } from '@/domain/patient/state/mutate/use-mutate-supabase-update-field';
import { useShareUpdatedPatient } from '@/domain/patient/state/store/use-share-updated-patient';
import { cn } from '@/lib/utils';
import React, { HTMLAttributes } from 'react';
import {
  Control,
  FieldValue,
  FieldValues,
  Path,
  useFormContext
} from 'react-hook-form';
import { ZodObject } from 'zod';
import { TransferIncomingPatientFormSchema } from '../schema/transfer-incoming-patient-form-schema';

interface TransferPatientSelectStatusFieldProps {
  control: Control<TransferIncomingPatientFormSchema>;
  placeholder?: string;
  label?: string;
  name: Extract<
    Path<TransferIncomingPatientFormSchema>,
    `responseStatusCodeId`
  >;
  options: GlobalCommList[];
  isEditableTransferRequestPatient: boolean;
}
export const TransferPatientSelectStatusField = ({
  control,
  placeholder,
  label,
  name,
  className,
  options,
  isEditableTransferRequestPatient,
  ...props
}: TransferPatientSelectStatusFieldProps & HTMLAttributes<HTMLDivElement>) => {
  const { getValues, setValue } =
    useFormContext<TransferIncomingPatientFormSchema>();
  const patientId = getValues('linkedPatientId') as string | undefined;
  const fieldStatus = usePatientFieldDisabled({
    patientId,
    fieldName: 'TRANSFER_RESPONSE'
  });

  const updateSupabasePatientFieldStatus = useMutateSupabasePatientField();

  const updatedPatient = useShareUpdatedPatient((state) =>
    state.updates.get('TRANSFER_RESPONSE')?.get(patientId ?? '')
  ) as FieldValue<TransferIncomingPatientFormSchema>;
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
  //RT UPDATE
  React.useEffect(() => {
    if (!patientId || !updatedPatient) return;

    /**
     * @Important
     * updatedPatient[name] 값은 null | number인데 그대로 setValue안에 넣으면 무한 렌더링이 일어난다. 이유는 string으로 select value는 string | undefined만 받기 때문이기에 변환 해줘야 한다. 그래서 convertToInputFieldValue 함수를 사용해서 변환해준다. 아래의 코드를 보면 EMPTY.REPLACE_VALUE를 넣어주는데 이 값은 updatedPatient[name]값 이 null일 경우가 있기 때문에 변환해줘야 한다.
     */
    const schema = patientInputFieldSchemas['transferResponse'];
    if (schema instanceof ZodObject) {
      const validatedValue = schema
        .strip()
        .parse(updatedPatient) as FieldValues;
      setValue(name, validatedValue['transferResponseStatusCodeId']);
    }
  }, [updatedPatient]);
  const isDisabled = patientId && isFocus ? fieldStatus.disabled : false;
  {
    /* 내가 편집중 */
  }
  const editingByME = patientId && isFocus && !fieldStatus.disabled;
  {
    /* 다른사람이 편집중 */
  }
  const editingByOther = patientId && isFocus && fieldStatus.disabled;

  // unmount
  React.useEffect(() => {
    // 저장 버튼 이후 API 실시간 끝난 이후에 umount 되므로 시점 순서는 맞음
    return () => {
      if (!patientId || !fieldStatus.hospitalId) return;
      updateSupabasePatientFieldStatus.mutate({
        hospitalId: fieldStatus.hospitalId,
        patientId,
        inputFieldId: 'TRANSFER_RESPONSE',
        status: STATUS.DONE,
        updater_id: fieldStatus.currentUser,
        updater_name: fieldStatus.updaterName ?? null
      });
    };
  }, []);
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className={className} {...props}>
          <FormLabel className={`${label ? 'dark:text-white' : 'hidden'} w-20`}>
            {label}
          </FormLabel>
          <Select
            onOpenChange={(isOpen) => {
              if (isOpen) {
                if (!patientId || !fieldStatus.hospitalId) return;
                updateSupabasePatientFieldStatus.mutate({
                  hospitalId: fieldStatus.hospitalId,
                  patientId,
                  inputFieldId: 'TRANSFER_RESPONSE',
                  status: STATUS.EDIT,
                  updater_id: fieldStatus.currentUser,
                  updater_name: fieldStatus.updaterName ?? null
                });
              }
            }}
            disabled={isDisabled || isEditableTransferRequestPatient}
            onValueChange={field.onChange}
            value={field.value?.toString() ?? undefined}>
            <FormControl>
              <SelectTrigger
                className={cn(
                  'dark:bg-[#252526] dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_3px_#FFFFFF14]',
                  'dark:data-[state=open]:border-stone-50',

                  'select-trigger' /* 클랙스추가 */,
                  ' w-full h-8',
                  'dark:text-[#969696]',
                  'dark:data-[placeholder]:text-muted-foreground dark:text-white',

                  // 내가 편집중일때
                  editingByME &&
                    'dark:bg-black dark:border-2 dark:border-stone-50',
                  /* 다른사람이 편집중 일때 */
                  editingByOther &&
                    'dark:bg-[#3D3D40] dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] border border-[#dfdfe0] pointer-events-none dark:text-[#969696] disabled:opacity-100',
                  'mt-0'
                )}>
                <SelectValue placeholder={placeholder ? placeholder : '선택'} />
              </SelectTrigger>
            </FormControl>

            <SelectContent>
              <SelectItem
                key={REPLACE_EMPTY.REPLACE_VALUE}
                value={REPLACE_EMPTY.REPLACE_VALUE}>
                {REPLACE_EMPTY.REPLACE_LABEL}
              </SelectItem>
              {options.map((option) => (
                <SelectItem key={option.id} value={option.id.toString()}>
                  {option.detailCodeName}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </FormItem>
      )}
    />
  );
};
