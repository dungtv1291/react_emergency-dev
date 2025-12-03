import { BedListPatientSchema } from '@/domain/bed/schema/bedList-schema';
import { DraggableSchema } from '@/domain/bed/schema/draggable-schema';
import { usePatientFieldDisabled } from '@/domain/patient/hooks/use-patient-field-disabled';
import { STATUS } from '@/domain/patient/schema/supabase-patient-field-schema';
import { isReferPatientCodeId } from '@/domain/utils/utils';
import { cn } from '@/lib/utils';
import { Ban } from 'lucide-react';
import React from 'react';

interface PatientPageDraggableItemProps<T> {
  item: T;
  draggedItem: T | null;
  dragOverTarget: T | null;
  handleDragStart: (item: T) => void;
  handleDragOver: (item: T) => void;
  handleDragLeave: (item: T) => void;
  handleDragEnd: () => void;
  onDragStartUpdate: (
    hospitalId: string,
    patientId: string,
    updater_id: string,
    updater_name: string | null
  ) => void;
  onDropUpdate: () => void;
  onDragEndUpdate: () => void;
}

/**
 * dragg 했다가 삑사리 나서 dragOverTarget이 null이 되는 경우
 * drag 했다가 drop시 병상에 patientId가 들어있고 draggedItem의 patientId가 같은 경우
 *
 */

export const PatientPageDraggableItem = React.memo(
  <T extends BedListPatientSchema & DraggableSchema>({
    item,
    dragOverTarget,
    draggedItem,
    handleDragEnd,
    handleDragLeave,
    handleDragOver,
    handleDragStart,
    onDragStartUpdate,
    onDropUpdate,
    onDragEndUpdate
  }: PatientPageDraggableItemProps<T>) => {
    const ghostRef = React.useRef<HTMLDivElement>(null);
    const fieldStatus = usePatientFieldDisabled({
      patientId: item.patient?.id,
      fieldName: 'BED_ID'
    });

    const [isDragging, setIsDragging] = React.useState(false);

    // mount && update
    React.useEffect(() => {
      if (!item.patient || item.patient.id.length === 0) return;
      if (
        fieldStatus.disabled &&
        fieldStatus.status === STATUS.EDIT &&
        !isDragging
      ) {
        setIsDragging(true);
      }
      if (
        !fieldStatus.disabled &&
        fieldStatus.status === STATUS.DONE &&
        isDragging
      ) {
        setIsDragging(false);
      }
    }, [item.patient, fieldStatus.disabled, fieldStatus.status]);

    // unmount
    React.useEffect(() => {
      return () => {
        if (ghostRef.current) {
          ghostRef.current.style.display = 'none'; // Ghost 숨김 (안전장치)
        }
      };
    }, []);

    /**
   * 	1.	patientId가 존재하고
  2.	fieldStatus.disabled가 false이며 (편집 가능 상태)
  3.	현재 드래그 중이지 않은 상태 (isDragging === false)
   */
    const hasPatient = !!item.patient;
    const isDraggable = hasPatient && !fieldStatus.disabled;
    // 편집 상태

    const getItemStyles = () => ({
      gridColumn: `${item.colIndex + 1} / span ${item.colSpan}`,
      gridRow: `${item.rowIndex + 1} / span ${item.rowSpan}`,
      textAlign: 'center' as const,
      outline: `1px solid ${item.zoneColor}`,
      borderRadius: '6px'
    });

    const getHeaderStyles = () => ({
      padding: '2px',
      color: item.zoneColor ?? ''
    });

    {
      /* 환자 이름이 없으면 의뢰자의 etcName 또는 hospital이름 표기 referrerName에 병원이름이 들어가는 경우도 있음 referrerCodeId가 50인 경우 referrerName에 병원이름이 들어있고 50이 아니면 referrerEtchName */
    }

    const isDisabled =
      hasPatient && !isDragging ? !fieldStatus.disabled : false;

    const editingByME = hasPatient && isDragging && !fieldStatus.disabled; // 내가 편집 중
    const editingByOther = hasPatient && isDragging && fieldStatus.disabled; // 다른 사용자가 편집

    const updateGhostStyles = () => {
      const ghost = ghostRef.current;
      if (!ghost) return;

      ghost.style.width = '64px';
      ghost.style.height = '48px';
      ghost.style.border = `2px solid ${item.zoneColor}`;
      ghost.style.display = 'flex';
      ghost.style.alignItems = 'center';
      ghost.style.justifyContent = 'center';
      ghost.innerText = item.zoneBedName ?? '';
      ghost.style.opacity = '1';
      ghost.style.borderRadius = '8px';
    };

    const handleDragStartEvent = (e: React.DragEvent<HTMLLIElement>) => {
      if (!isDraggable) return;
      setIsDragging(true);
      handleDragStart(item);
      onDragStartUpdate(
        fieldStatus.hospitalId as string,
        item.patient?.id as string,
        fieldStatus.currentUser,
        fieldStatus.updaterName ?? null
      );

      updateGhostStyles();
      const ghost = ghostRef.current;
      if (ghost) {
        e.dataTransfer.setDragImage(
          ghost,
          ghost.offsetWidth / 2,
          ghost.offsetHeight / 2
        );
      }
    };
    React.useEffect(() => {
      const ghost = ghostRef.current;
      if (!ghost) return;
      if (dragOverTarget?.patient && dragOverTarget.patient.id) {
        ghost.innerText = '';
      }
    }, [dragOverTarget]);
    return (
      <>
        <li
          key={`${item.bedId}-${item.zoneName}${item.bedName}`}
          data-key={`${item.bedId}-${item.zoneName}${item.bedName}`}
          className={cn(
            'truncate text-sm flex flex-col relative min-h-[44px] max-w-[140px] min-w-[60px] max-h-[100px]',
            draggedItem === item ? 'cursor-grabbing ' : '',
            dragOverTarget === item &&
              item.patient &&
              item.patient.id.length > 0
              ? '!bg-white'
              : '',
            dragOverTarget === item && item.patient
              ? 'cursor-not-allowed !bg-black opacity-30'
              : '',
            dragOverTarget === item &&
              (!item.patient || item.patient.id.length === 0) &&
              '!outline-2 !ring-2 !ring-red-800 !outline-dashed !outline-white !ring-offset-0 !outline-offset-1',
            `${editingByME ? '!outline-1 !outline-black !outline-dashed ring-2 ring-white !ring-offset-1 !outline-offset-1' : ''}`,
            `${editingByOther ? '!dark:bg-[#414141] !dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] opacity-60 !outline-2 !outline-white' : ''}`,
            hasPatient
              ? 'bg-[#717171] shadow-[3px_3px_10px_rgba(0,0,0,0.2)] dark:bg-[#717171] dark:shadow-[3px_3px_10px_rgba(0,0,0,0.2)]'
              : 'dark:bg-[#404040]',

            // 예약환자일 때 UI
            isReferPatientCodeId(
              item.patient?.locationCodeId ?? null,
              item.patient?.referCodeId ?? null
            ) && 'dark:bg-[#404040]'
          )}
          style={{
            ...getItemStyles()
          }}
          draggable={isDisabled || fieldStatus.disabled}
          onDragOver={(e) => {
            e.preventDefault();
          }}
          onDragLeave={() => {
            handleDragLeave(item);
          }}
          onDragEnter={() => {
            handleDragOver(item);
          }}
          onDragStart={handleDragStartEvent}
          onDrop={onDropUpdate}
          onDragEnd={() => {
            if (!isDraggable) return;
            setIsDragging(false);
            handleDragEnd();
            onDragEndUpdate();
          }}>
          <h5
            className='text-left text-xs !pl-1 font-bold'
            style={getHeaderStyles()}>
            {item.zoneBedName}
          </h5>
          {item.patient && item.patient.id.length > 0 && (
            <img
              src={
                item.patient?.specialNotes &&
                item.patient.specialNotes.length > 0
                  ? '/patient/images/user-special.png'
                  : isReferPatientCodeId(
                        item.patient?.locationCodeId ?? null,
                        item.patient?.referCodeId ?? null
                      )
                    ? '/patient/images/user-large.svg'
                    : '/patient/images/user-default.png'
              }
              alt='환자 상태'
              width={14}
              height={14}
              className='block ml-auto mr-2 mt-auto pb-2'
            />
          )}

          {dragOverTarget === item && item.patient && (
            <span
              className={cn(
                'absolute inset-0 flex items-center justify-center z-10 pointer-events-none'
              )}>
              <Ban size={30} />
            </span>
          )}
        </li>
        <div
          ref={ghostRef}
          style={{
            // display: 'contents',
            position: 'absolute',
            top: -99999,
            left: -99999,
            opacity: 0,
            pointerEvents: 'none',
            zIndex: -1
          }}
        />
      </>
    );
  }
);
