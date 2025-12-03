import { Button } from '@/components/ui/button';
import { EditableRevivalForm } from '@/domain/patient/form/form-editable/editable-revival-form';
import { usePatientFieldDisabled } from '@/domain/patient/hooks/use-patient-field-disabled';
import { STATUS } from '@/domain/patient/schema/supabase-patient-field-schema';
import { EditableRevivalDefaultValues } from '@/domain/patient/types/form-types';
import { openGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import { cn } from '@/lib/utils';
import React from 'react';
import { z } from 'zod';
interface EditableRevivalProps {
  defaultValues: EditableRevivalDefaultValues;
  label: JSX.Element[];
  disabled?: boolean;
}
const validSchema = z.object({
  hospitalId: z.string(),
  patientId: z.string()
});
export const ColumnRevivalModalBox = ({
  defaultValues,
  label
}: EditableRevivalProps) => {
  const validatedBaseData = validSchema.safeParse({
    hospitalId: defaultValues.hospitalId,
    patientId: defaultValues.id
  });
  const patientId = validatedBaseData.success
    ? validatedBaseData.data.patientId
    : null;
  const fieldStatus = usePatientFieldDisabled({
    patientId,
    fieldName: 'REVIVAL'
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
      className={cn(
        'flex justify-center flex-col gap-0 items-start',
        'w-full p-0 leading-4 h-12',
        'shadow-none',
        'font-light',
        // 내가 편집중일때
        editingByME && 'dark:bg-black border-2 border-stone-50',
        //다른 사람 편집중
        editingByOther &&
          'dark:bg-[#444446] dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] border border-[#dfdfe0] disabled:opacity-60 dark:text-[#969696] pointer-events-none'
      )}
      variant={'ghost'}
      onClick={(e) => {
        e.stopPropagation();
        openGlobalDialog(EditableRevivalForm, {
          defaultValues,
          dialogContentProps: {
            className:
              'h-[300px] overflow-auto max-w-lg custom-scrollbar [&_button]:bg-[#CCCCCC] [&>button]:opacity-40 [&>button]:rounded-full [&>button]:text-black [&>button]:mt-2 [&>button]:w-6 [&>button]:h-6'
          }
        });
      }}>
      {label}
    </Button>
  );
};
