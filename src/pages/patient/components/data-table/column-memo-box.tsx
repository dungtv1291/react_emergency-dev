import { Button } from '@/components/ui/button';
import { EditableMemoForm } from '@/domain/patient/form/form-editable/editable-memo-form';
import { usePatientFieldDisabled } from '@/domain/patient/hooks/use-patient-field-disabled';
import { REPLACE_EMPTY } from '@/domain/patient/schema/patient-input-field-schema';
import { STATUS } from '@/domain/patient/schema/supabase-patient-field-schema';
import { EditableMemoDefaultValues } from '@/domain/patient/types/form-types';
import { GlobalCommList } from '@/global-schema/global-comm-list/globalcomm-list-schema';
import { openGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import { cn } from '@/lib/utils';
import React from 'react';
import { z } from 'zod';

interface EditableMemoFormProps {
  options: GlobalCommList[];
  defaultValues: EditableMemoDefaultValues;
  label: string | null;
  disabled?: boolean;
}
const validSchema = z.object({
  hospitalId: z.string(),
  patientId: z.string()
});
export const ColumnMemoModalBox = ({
  defaultValues,
  options,
  label
}: EditableMemoFormProps) => {
  const validatedBaseData = validSchema.safeParse({
    hospitalId: defaultValues.hospitalId,
    patientId: defaultValues.id
  });

  const patientId = validatedBaseData.success
    ? validatedBaseData.data.patientId
    : null;

  const fieldStatus = usePatientFieldDisabled({
    patientId,
    fieldName: 'MEMO'
  });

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
  {
    /* 내가 편집중 */
  }
  const isDisabled = patientId && isFocus ? fieldStatus.disabled : false;
  const editingByME = patientId && isFocus && !fieldStatus.disabled;
  {
    /* 다른사람이 편집중 */
  }
  const editingByOther = patientId && isFocus && fieldStatus.disabled;

  return (
    <Button
      disabled={isDisabled}
      key={defaultValues.id}
      variant={'ghost'}
      className={cn(
        'flex h-10 items-center rounded-md border border-input text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 text-left bg-transparent w-full',
        'border border-transparent shadow-none',
        'px-1',
        // 내가 편집중일때
        editingByME && 'dark:bg-black border-2 border-stone-50',
        //다른 사람 편집중
        editingByOther &&
          'dark:bg-[#444446] dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] border border-[#dfdfe0] disabled:opacity-60 dark:text-[#969696] pointer-events-none'
      )}
      onClick={(e) => {
        e.stopPropagation();
        openGlobalDialog(EditableMemoForm, {
          options,
          defaultValues,
          dialogContentProps: {
            className:
              'h-[330px] overflow-auto max-w-lg custom-scrollbar [&_button]:bg-[#CCCCCC] [&>button]:opacity-40 [&>button]:rounded-full [&>button]:text-black [&>button]:mt-2 [&>button]:w-6 [&>button]:h-6'
          }
        });
      }}>
      {label ?? REPLACE_EMPTY.REPLACE_LABEL}
    </Button>
  );
};
