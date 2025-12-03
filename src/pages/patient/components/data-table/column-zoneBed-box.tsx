import { Button } from '@/components/ui/button';
import { BedListPatientSchema } from '@/domain/bed/schema/bedList-schema';
import { usePatientFieldDisabled } from '@/domain/patient/hooks/use-patient-field-disabled';
import { STATUS } from '@/domain/patient/schema/supabase-patient-field-schema';
import { useMutateSupabasePatientField } from '@/domain/patient/state/mutate/use-mutate-supabase-update-field';
import { openGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import { cn } from '@/lib/utils';
import React from 'react';
import { z } from 'zod';
import BedDialog from '../../dialog/bed-select-dialog/patientPage-bed-select-dialog';

interface ColumnZoneBedBoxProps {
  bedId: string | null;
  zoneBedName: string | null;
  hospitalId: string | null;
  id: string | null;
}
const validSchema = z.object({
  hospitalId: z.string(),
  patientId: z.string()
});
export const ColumnZoneBedBox = ({
  bedId,
  zoneBedName,
  hospitalId,
  id
}: ColumnZoneBedBoxProps) => {
  const validatedBaseData = validSchema.safeParse({
    hospitalId,
    patientId: id
  });

  const patientId = validatedBaseData.success
    ? validatedBaseData.data.patientId
    : null;

  const fieldStatus = usePatientFieldDisabled({
    patientId,
    fieldName: 'BED_ID'
  });

  const updateSupabasePatientFieldStatus = useMutateSupabasePatientField();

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

  // update, unmount  supabase patient field status 상태변경
  // React.useEffect(() => {
  //   return () => {
  //     if (!patientId || !fieldStatus.hospitalId) return;

  //     if (
  //       fieldStatus.currentUser === fieldStatus.updater_id &&
  //       isFocus &&
  //       fieldStatus.status === STATUS.EDIT
  //     ) {
  //       updateSupabasePatientFieldStatus.mutate({
  //         hospitalId: fieldStatus.hospitalId,
  //         patientId,
  //         inputFieldId: 'BED_ID',
  //         status: STATUS.DONE,
  //         updater_id: fieldStatus.currentUser
  //       });
  //     }
  //   };
  // }, [isFocus, fieldStatus.status]);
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
      variant={'ghost'}
      disabled={isDisabled}
      className={cn(
        'text-center bg-transparent',
        'shadow-none',
        'font-light',
        'w-[54px] px-[2px]',
        // 내가 편집중일때
        editingByME && 'border-2 border-white dark:bg-black',
        //다른 사람 편집중
        editingByOther &&
          'dark:bg-[#5f5f5f] dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] border border-[#c4c4c4] pointer-events-none'
      )}
      onClick={(e) => {
        e.stopPropagation();
        if (!patientId) return;
        openGlobalDialog(BedDialog, {
          patientId: patientId,
          hospitalId: fieldStatus.hospitalId,
          updater_id: fieldStatus.currentUser,
          updater_name: fieldStatus.updaterName ?? null,
          bedId,
          onSelectedBed: (
            isFocus?: boolean,
            _?: BedListPatientSchema | null
          ) => {
            setIsFocus(isFocus ?? false);
          },

          // onOpenChange: (isOpen: boolean) => {
          //   if (!isOpen && patientId) {
          //     if (!fieldStatus.hospitalId) return;
          //     updateSupabasePatientFieldStatus.mutate(
          //       {
          //         patientId,
          //         inputFieldId: 'BED_ID',
          //         status: STATUS.DONE,
          //         hospitalId: fieldStatus.hospitalId,
          //         updater_id: fieldStatus.currentUser
          //       },
          //       {
          //         onSettled: (_, __, variables) => {
          //           setIsFocus(false); // 포커스 해제
          //           clearShareUpdatedPatient(
          //             'BED_ID',
          //             variables.patientId as string
          //           );
          //         }
          //       }
          //     );
          //   }
          // },

          dialogContentProps: {
            className:
              'h-fit max-h-[96dvh] flex flex-col overflow-auto min-w-[550px] max-w-fit custom-scrollbar pt-10 gap-2  pb-0 [&>button]:bg-[#CCCCCC] [&>button]:opacity-40 [&>button]:rounded-full [&>button]:text-black [&>button]:w-5 [&>button]:h-5 pb-2'
          }
        });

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
      }}>
      {zoneBedName}
    </Button>
  );
};
