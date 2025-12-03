import React, { useState } from 'react';

import { STATUS } from '@/domain/patient/schema/supabase-patient-field-schema';
import { useMutateServerPatientField } from '@/domain/patient/state/mutate/use-mutate-server-patient-update-field';
import { useMutateSupabasePatientField } from '@/domain/patient/state/mutate/use-mutate-supabase-update-field';
import { useDragDropHook } from '@/hooks/use-drag-drop-hook';
import { cn } from '@/lib/utils';
import { useBedPageAllEmergencyColunmFilterStore } from '../../state/store/all-emergency-room/use-all-emergency-global-column-filter-store';
import { groupByZone } from '../../utils/bed-zone-util';

import { BedListPatientSchema } from '@/domain/bed/schema/bedList-schema';
import { BedPageBedZoneSchema } from '@/domain/bed/schema/bedZone-schema';
import { DraggableSchema } from '@/domain/bed/schema/draggable-schema';
import { EditableSpecialNotesForm } from '@/domain/patient/form/form-editable/editable-specialNotes-form';
import { RegisterForm } from '@/domain/patient/form/form-register/register-form';
import { usePatientFieldDisabled } from '@/domain/patient/hooks/use-patient-field-disabled';
import { usePatientInputFieldStore } from '@/domain/patient/state/store/use-patient-input-field-store';
import { clearShareUpdatedPatient } from '@/domain/patient/state/store/use-share-updated-patient';
import { openGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import { BedPageDraggableItem } from './bedPage-draggable-item';
import { BedPageStationitem } from './bedPage-station-item';

interface DraggableBedPageListProps<T> {
  bedList: T[];
  scale: number;
  bedZoneList?: BedPageBedZoneSchema[];
}

const BedPageDraggableList = <
  T extends DraggableSchema & BedListPatientSchema
>({
  bedList,
  scale,
  bedZoneList
}: DraggableBedPageListProps<T>) => {
  const [hoveredZoneId, _] = useState<string | null>(null);
  const {
    dragOverTarget,
    draggedItem,
    handleDragEnd,
    handleDragLeave,
    handleDragOver,
    handleDragStart
  } = useDragDropHook<T>();
  // drop하고 끝난 건가 drop 하지 않고 drag End로만 간건지에따라 supabase 업데이트 처리
  const [dropState, setDropState] = React.useState(false);
  const { currentUser, updaterName } = usePatientInputFieldStore();
  const updateSupabasePatientFieldStatus = useMutateSupabasePatientField();
  const updateServerPatientCodeIdField = useMutateServerPatientField();
  const columnFilters = useBedPageAllEmergencyColunmFilterStore(
    (state) => state.columnFilters
  );

  const handleDragStartUpdate = (
    hospitalId: string,
    patientId: string,
    updater_id: string
  ) => {
    updateSupabasePatientFieldStatus.mutate({
      hospitalId,
      patientId,
      inputFieldId: 'BED_ID',
      status: STATUS.EDIT,
      updater_id,
      updater_name: updaterName
    });
  };

  const handleDropUpdate = (
    patientId: string,
    bedId: string,
    updater_id: string,
    hospitalId: string | null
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
          updater_name: updaterName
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
              updater_name: updaterName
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
    updater_id: string
  ) => {
    updateSupabasePatientFieldStatus.mutate({
      hospitalId,
      patientId,
      inputFieldId: 'BED_ID',
      status: STATUS.DONE,
      updater_id,
      updater_name: updaterName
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
            'h-[90dvh] max-h-[780px] overflow-auto max-w-4xl custom-scrollbar  p-4 [&>button]:bg-[#CCCCCC] [&>button]:opacity-40 [&>button]:rounded-full [&>button]:w-6 [&>button]:h-6 [&>button]:text-black pb-3'
        }
      });
    };

  const handleOpenEditableSpecialNotes =
    (defaultValues: BedListPatientSchema) => () => {
      openGlobalDialog(EditableSpecialNotesForm, {
        defaultValues,
        dialogContentProps: {
          className:
            'sm:max-h-[calc(100dvh-4rem)] max-h-[500px] flex flex-col overflow-auto max-w-lg custom-scrollbar p-4 [&>button]:bg-[#CCCCCC] [&>button]:opacity-40 [&>button]:rounded-full [&>button]:w-6 [&>button]:h-6 [&>button]:text-black'
        },
        onOpenChange(isOpen) {
          if (!isOpen) {
            if (
              !defaultValues.patient ||
              !defaultValues.patient.hospitalId ||
              !currentUser
            )
              return;
            updateSupabasePatientFieldStatus.mutate(
              {
                hospitalId: defaultValues.patient.hospitalId,
                patientId: defaultValues.patient.id,
                inputFieldId: 'BED_ID',
                status: STATUS.DONE,
                updater_id: currentUser,
                updater_name: updaterName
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
      });
    };
  const groupedBedList = groupByZone(bedList, bedZoneList || []);

  return (
    <>
      {groupedBedList.map(([zone, group]) => {
        const totalColumns = Math.max(
          ...group.map((f) => f.colIndex + f.colSpan)
        );
        const totalRows = Math.max(...group.map((f) => f.rowIndex + f.rowSpan));
        const bedZoneFilters = columnFilters.filter((f) => f.id === 'bed');
        const isZoneDimmed =
          bedZoneFilters.length === 0 ||
          !bedZoneFilters.some(
            (f) => Array.isArray(f.value) && f.value.includes(zone.zoneName)
          );

        return (
          <li
            // onMouseEnter={() => setHoveredZoneId(zone.zoneId)}
            // onMouseLeave={() => setHoveredZoneId(null)}
            className={cn(
              'relative grid grid-cols-subgrid grid-rows-subgrid',
              ` ${isZoneDimmed ? 'opacity-30 pointer-events-none' : 'opacity-100'} transition-opacity duration-300 ease-in-out`,

              hoveredZoneId === zone.zoneId &&
                !isZoneDimmed &&
                `border-[${zone.zoneColor}]  bg-[${zone.zoneColor}-50]`
              // `border-[${zone.zoneColor}] border-4`
            )}
            key={zone.zoneId}
            style={{
              gridColumn: `${zone.colIndex + 1}/ span ${totalColumns - zone.colIndex}`,
              gridRow: `${zone.rowIndex + 1}/ span ${totalRows - zone.rowIndex}`
            }}>
            {/* {hoveredZoneId === zone.zoneId && !isZoneDimmed && (
              <Button
                className='absolute top-2 right-2 bg-white border border-gray-300 px-2 py-1 text-sm shadow hover:bg-gray-100 z-10'
                onClick={() =>
                  window.open('https://www.instiz.net/pt/3307754', '_blank')
                }>
                <img
                  src='https://i.ytimg.com/vi/2H7JVhIWVUk/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLBwbwdgcX9MpqmomEYvpa2ZLXu0AA'
                  alt=''
                  className='w-20 h-20 object-cover rounded-full'
                />

                <img
                  src='https://i.namu.wiki/i/xxyTLDbYnN4uGEFNR-VpNVMa-iK5c5-zvzd4VOoBOuMBfzhqx1K8mcToaQ7K17D7OoqypoJolu3uAKURgooBOQ.webp'
                  className='w-24 h-24 object-cover '
                />
              </Button>
            )} */}

            {group.map((item) => {
              const fieldStatus = usePatientFieldDisabled({
                patientId: item.patient?.id,
                fieldName: 'BED_ID'
              });
              const handleDropped = () => {
                const isDroppable =
                  !!draggedItem?.patient &&
                  !!draggedItem?.bedId &&
                  !!dragOverTarget &&
                  draggedItem.bedId !== dragOverTarget.bedId &&
                  !!dragOverTarget.bedId &&
                  !dragOverTarget.patient;

                if (isDroppable) {
                  handleDropUpdate(
                    draggedItem.patient?.id as string,
                    dragOverTarget.bedId,
                    currentUser,
                    fieldStatus.hospitalId
                  );
                }

                setDropState(true);
              };

              const handleDragEnded = () => {
                if (!dropState) {
                  if (
                    dragOverTarget?.bedId === draggedItem?.bedId ||
                    !dragOverTarget ||
                    fieldStatus.status === STATUS.EDIT
                  ) {
                    handlDragEndFieldStatus(
                      fieldStatus.hospitalId as string,
                      item.patient?.id as string,
                      currentUser
                    );
                  }
                  return;
                }
                setDropState(false);
              };
              return (
                <BedPageDraggableItem
                  key={item.bedId}
                  item={item}
                  scale={scale}
                  zoneColIndex={zone.colIndex}
                  zoneRowIndex={zone.rowIndex}
                  draggedItem={draggedItem}
                  dragOverTarget={dragOverTarget}
                  handleDragStart={handleDragStart}
                  handleDragOver={handleDragOver}
                  handleDragLeave={handleDragLeave}
                  handleDragEnd={handleDragEnd}
                  onDragStartUpdate={handleDragStartUpdate}
                  onDropUpdate={handleDropped}
                  onDragEndUpdate={handleDragEnded}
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
          </li>
        );
      })}

      {bedZoneList &&
        bedZoneList
          .filter((list) => !list.bedAvailable)
          .map((station) => (
            <BedPageStationitem
              key={station.zoneId}
              columnFilters={columnFilters}
              station={station}
              draggable={false}
            />
          ))}
    </>
  );
};

export default BedPageDraggableList;
