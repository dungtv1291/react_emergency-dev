import { BedListPatientSchema } from '@/domain/bed/schema/bedList-schema';
import { DraggableSchema } from '@/domain/bed/schema/draggable-schema';
import { usePatientFieldDisabled } from '@/domain/patient/hooks/use-patient-field-disabled';
import { STATUS } from '@/domain/patient/schema/supabase-patient-field-schema';
import { useMutateServerPatientField } from '@/domain/patient/state/mutate/use-mutate-server-patient-update-field';
import { useMutateSupabasePatientField } from '@/domain/patient/state/mutate/use-mutate-supabase-update-field';
import { clearShareUpdatedPatient } from '@/domain/patient/state/store/use-share-updated-patient';
import { useDragDropHook } from '@/hooks/use-drag-drop-hook';
import { useState } from 'react';
import { PatientPageDraggableItem } from './patientPage-draggable-item';

interface DraggableListProps<T> {
  draggables: T[];
}
export const PatientPageDraggableList = <
  T extends BedListPatientSchema & DraggableSchema
>({
  draggables
}: DraggableListProps<T>) => {
  const {
    dragOverTarget,
    draggedItem,
    handleDragEnd,
    handleDragLeave,
    handleDragOver,
    handleDragStart
  } = useDragDropHook<BedListPatientSchema & DraggableSchema>();
  // drop하고 끝난 건가 drop 하지 않고 drag End로만 간건지에따라 supabase 업데이트 처리
  const [dropState, setDropState] = useState(false);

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
    updateSupabasePatientFieldStatus.mutate(
      {
        hospitalId,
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
  };

  return (
    <>
      {draggables.map((item) => {
        const fieldStatus = usePatientFieldDisabled({
          patientId: item.patient?.id,
          fieldName: 'BED_ID'
        });

        const handleDropped = () => {
          const isDroppable =
            draggedItem &&
            dragOverTarget &&
            draggedItem.bedId !== dragOverTarget.bedId &&
            !dragOverTarget.patient;

          if (isDroppable) {
            handleDropUpdate(
              draggedItem.patient?.id as string,
              dragOverTarget.bedId,
              fieldStatus.currentUser,
              fieldStatus.hospitalId,
              fieldStatus.updaterName ?? null
            );
          }
          if (draggedItem?.patient) {
            updateSupabasePatientFieldStatus.mutate({
              hospitalId: fieldStatus.hospitalId as string,
              patientId: draggedItem.patient?.id as string,
              inputFieldId: 'BED_ID',
              status: STATUS.DONE,
              updater_name: fieldStatus.updaterName ?? null
            });
          }
          setDropState(true);
        };

        const handleDragEndUpdate = () => {
          if (!dropState) {
            if (
              dragOverTarget?.bedId === draggedItem?.bedId ||
              !dragOverTarget ||
              fieldStatus.status === STATUS.EDIT
            ) {
              handlDragEndFieldStatus(
                fieldStatus.hospitalId as string,
                item.patient?.id as string,
                fieldStatus.currentUser,
                fieldStatus.updaterName ?? null
              );
            }
            return;
          }
          setDropState(false);
        };

        return (
          <PatientPageDraggableItem
            key={item.bedId}
            item={item}
            draggedItem={draggedItem}
            dragOverTarget={dragOverTarget}
            handleDragStart={handleDragStart}
            handleDragOver={handleDragOver}
            handleDragLeave={handleDragLeave}
            handleDragEnd={handleDragEnd}
            onDragStartUpdate={handleDragStartUpdate}
            onDropUpdate={handleDropped}
            onDragEndUpdate={handleDragEndUpdate}
          />
        );
      })}
    </>
  );
};
