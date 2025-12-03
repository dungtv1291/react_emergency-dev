import { BedListPatientSchema } from '@/domain/bed/schema/bedList-schema';
import { DraggableSchema } from '@/domain/bed/schema/draggable-schema';
import { EditableSpecialNotesForm } from '@/domain/patient/form/form-editable/editable-specialNotes-form';
import { RegisterForm } from '@/domain/patient/form/form-register/register-form';
import { STATUS } from '@/domain/patient/schema/supabase-patient-field-schema';
import { useMutateServerPatientField } from '@/domain/patient/state/mutate/use-mutate-server-patient-update-field';
import { useMutateSupabasePatientField } from '@/domain/patient/state/mutate/use-mutate-supabase-update-field';
import { clearShareUpdatedPatient } from '@/domain/patient/state/store/use-share-updated-patient';
import { openGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import { useDragDropHook } from '@/hooks/use-drag-drop-hook';
import React from 'react';
import { BedPageAssignedDraagableItem } from './bedPage-assigned-draggable-item';

interface BedPageAssignedDraggableListProps<T> {
  bedList: T[];
  scale: number;
}
export const BedPageAssignedDraggableList = <
  T extends BedListPatientSchema & DraggableSchema
>({
  bedList,
  scale
}: BedPageAssignedDraggableListProps<T>) => {
  const {
    dragOverTarget,
    draggedItem,
    handleDragEnd,
    handleDragLeave,
    handleDragOver,
    handleDragStart
  } = useDragDropHook<T>();
  const [dropState, setDropState] = React.useState<boolean>(false);
  const updateSupabasePatientFieldStatus = useMutateSupabasePatientField();
  const updateServerPatientCodeIdField = useMutateServerPatientField();

  const handleDragStartUpdate = (
    hospitalId: string,
    patientId: string,
    updater_id: string,
    updater_name: string | null
  ) => {
    updateSupabasePatientFieldStatus.mutate({
      hospitalId,
      patientId,
      inputFieldId: 'BED_ID',
      status: STATUS.EDIT,
      updater_id,
      updater_name
    });
  };

  const handleDropUpdate = (
    patientId: string,
    bedId: string,
    updater_id: string,
    hospitalId: string | null,
    updater_name: string | null
  ) => {
    updateServerPatientCodeIdField.mutate(
      {
        endPoint: 'bed',
        data: {
          id: patientId,
          bedId
        },
        field: {
          patientId,
          updater_id,
          inputFieldId: 'BED_ID',
          status: STATUS.EDIT,
          hospitalId: hospitalId as string,
          updater_name
        }
      },
      {
        onSettled: (_, __) => {
          updateSupabasePatientFieldStatus.mutate(
            {
              hospitalId: hospitalId as string,
              patientId,
              inputFieldId: 'BED_ID',
              status: STATUS.DONE,
              updater_id,
              updater_name
            },
            {
              onSettled: (_, __, variables) => {
                if (!variables || !variables.patientId) return;
                clearShareUpdatedPatient('BED_ID', variables.patientId);
              }
            }
          );
        }
      }
    );
  };

  const handlDragEndFieldStatus = (
    hospitalId: string,
    patientId: string,
    updater_id: string,
    updater_name: string | null
  ) => {
    updateSupabasePatientFieldStatus.mutate({
      hospitalId,
      patientId,
      inputFieldId: 'BED_ID',
      status: STATUS.DONE,
      updater_id,
      updater_name
    });
  };
  const handleOpenRegisterPatientModal =
    (bed: {
      bedId: null | string;
      zoneName: null | string;
      bedName: null | string;
    }) =>
    () => {
      openGlobalDialog(RegisterForm, {
        isBedRegister: true,
        bed,
        dialogContentProps: {
          className:
            'max-h-[91dvh] gap-2 flex flex-col overflow-auto max-w-4xl custom-scrollbar p-3 [&>button]:bg-[#CCCCCC] [&>button]:opacity-40 [&>button]:rounded-full [&>button]:w-5 [&>button]:h-5 [&>button]:text-black'
        }
      });
    };
  const handleOpenEditableSpecialNotes =
    (defaultValues: BedListPatientSchema) => () => {
      openGlobalDialog(EditableSpecialNotesForm, {
        defaultValues,
        dialogContentProps: {
          className:
            'sm:max-h-[calc(100dvh-4rem)] max-h-[500px] overflow-auto max-w-lg custom-scrollbar p-4 [&>button]:bg-[#CCCCCC] [&>button]:opacity-40 [&>button]:rounded-full [&>button]:w-5 [&>button]:h-5 [&>button]:text-black'
        }
      });
    };
  return (
    <>
      {bedList.map((item) => {
        const handleDropped = (
          hospitalId: string,
          updater_id: string,
          updater_name: string | null
        ) => {
          const isDroppable =
            draggedItem?.patient?.id &&
            draggedItem &&
            dragOverTarget &&
            draggedItem.bedId !== dragOverTarget.bedId &&
            !dragOverTarget.patient?.id?.length;

          if (isDroppable) {
            handleDropUpdate(
              draggedItem.patient?.id as string,
              dragOverTarget.bedId,
              updater_id,
              hospitalId,
              updater_name
            );
          }
          if (draggedItem?.patient) {
            updateSupabasePatientFieldStatus.mutate({
              hospitalId: hospitalId as string,
              patientId: draggedItem.patient?.id as string,
              inputFieldId: 'BED_ID',
              status: STATUS.DONE,
              updater_id: updater_id,
              updater_name
            });
          }
          setDropState(true);
        };

        const handleDragEndUpdate = (
          hospitalId: string,
          updater_id: string,
          updater_name: string | null,
          fieldStatus: STATUS
        ) => {
          if (!dropState) {
            if (
              dragOverTarget?.bedId === draggedItem?.bedId ||
              !dragOverTarget ||
              fieldStatus === STATUS.EDIT
            ) {
              handlDragEndFieldStatus(
                hospitalId,
                item.patient?.id as string,
                updater_id,
                updater_name
              );
            }
            return;
          }
          setDropState(false);
        };
        return (
          <BedPageAssignedDraagableItem
            key={item.bedId}
            item={item}
            scale={scale}
            draggedItem={draggedItem}
            dragOverTarget={dragOverTarget}
            handleDragStart={handleDragStart}
            handleDragOver={handleDragOver}
            handleDragLeave={handleDragLeave}
            handleDragEnd={handleDragEnd}
            onDragStartUpdate={handleDragStartUpdate}
            onDropUpdate={handleDropped}
            onDragEndUpdate={handleDragEndUpdate}
            {...(!item.patient && {
              onOpenRegisterPatientModal: handleOpenRegisterPatientModal({
                bedId: item.bedId,
                zoneName: item.zoneName,
                bedName: item.bedName
              })
            })}
            {...(item.patient && {
              onOpenEditableSpecialNotesModal:
                handleOpenEditableSpecialNotes(item)
            })}
          />
        );
      })}
    </>
  );
};
