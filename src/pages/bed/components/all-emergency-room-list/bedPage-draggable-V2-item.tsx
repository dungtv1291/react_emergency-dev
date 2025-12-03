import { BedListPatientSchema } from '@/domain/bed/schema/bedList-schema';
import { DraggableSchema } from '@/domain/bed/schema/draggable-schema';
import { usePatientFieldDisabled } from '@/domain/patient/hooks/use-patient-field-disabled';
import { STATUS } from '@/domain/patient/schema/supabase-patient-field-schema';
import { isReferPatientCodeId } from '@/domain/utils/utils';
import { cn } from '@/lib/utils';
import { Ban } from 'lucide-react';

import React from 'react';
import { useCheckPatientAccessPermissions } from '../../hooks/check-patient-access-permissions';

interface BedPageDraggableItemProps<T> {
  item: T;
  draggedItem: T | null;
  dragOverTarget: T | null;
  scale: number;
  isZoneDimmed: boolean; // 영역 컬럼 필터 여부에 따른 css
  handleDragStart: (item: T) => void; // handleDragStartUpdate
  handleDragOver: (item: T) => void;
  handleDragLeave: (item: T) => void;
  handleDragEnd: () => void; // handleDragEndUpdate
  onDragStartUpdate: (
    hospitalId: string,
    patientId: string,
    updater_id: string
  ) => void;
  onDropUpdate: () => void;
  onDragEndUpdate: () => void;

  onOpenRegisterPatientModal?: () => void;
  onOpenEditableSpecialNotesModal?: () => void;
}

export const BedPageDraggableItem = <
  T extends DraggableSchema & BedListPatientSchema
>({
  item,
  dragOverTarget,
  draggedItem,
  isZoneDimmed,
  scale,
  handleDragEnd,
  handleDragLeave,
  handleDragOver,
  handleDragStart,
  onDragStartUpdate,
  onDropUpdate,
  onDragEndUpdate,
  onOpenRegisterPatientModal,
  onOpenEditableSpecialNotesModal
}: BedPageDraggableItemProps<T>) => {
  const { isAccessPermissions } = useCheckPatientAccessPermissions();
  const ghostRef = React.useRef<HTMLDivElement | null>(null);
  const fieldStatus = usePatientFieldDisabled({
    patientId: item.patient?.id,
    fieldName: 'BED_ID'
  });
  const [isDragging, setIsDragging] = React.useState(false);
  // mount && update
  React.useEffect(() => {
    if (!item.patient) return;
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
      ghostRef.current = null;
    };
  }, []);
  const hasPatient = !!item.patient;
  const isDraggable = hasPatient && !fieldStatus.disabled;

  const getItemStyles = () => {
    return {
      gridColumn: `${item.colIndex + 1}/ span ${item.colSpan}`,
      gridRow: `${item.rowIndex + 1}/ span ${item.rowSpan}`,
      textAlign: 'center' as const,
      outlineColor: item.zoneColor ?? '',
      borderRadius: '6px',
      borderColor: draggedItem === item ? (item.zoneColor ?? '') : ''
    };
  };

  const getHeaderStyles = () => ({
    padding: '2px',
    color: item.zoneColor ?? ''
  });

  /* 환자 이름이 없으면 의뢰자의 etcName 또는 hospital이름 표기 referrerName에 병원이름이 들어가는 경우도 있음 referrerCodeId가 50인 경우 referrerName에 병원이름이 들어있고 50이 아니면 referrerEtchName */

  const displayName = (() => {
    if (!item.patient) return '';

    const { name, referrerName, referrerEtcName, referrerCodeId } =
      item.patient;

    // 이름이 존재할 경우
    if (name?.trim()) return name;

    // referrerCodeId가 50이면 병원이름(referrerName)
    if (referrerCodeId === 50 && referrerName?.trim()) {
      return referrerName.trim();
    }

    // 그 외엔 기타 의뢰자 이름(referrerEtcName)
    if (referrerEtcName?.trim()) {
      return referrerEtcName.trim();
    }

    return '';
  })();
  const isDisabled = hasPatient && !isDragging ? !fieldStatus.disabled : false;

  const editingByOther = hasPatient && isDragging && fieldStatus.disabled;
  const updateGhostStyles = () => {
    const ghost = ghostRef.current;
    if (!ghost) return;

    const effectiveScale = scale > 0 ? scale : 100;

    const baseWidth = 100; // Match min-w-[100px]
    const baseHeight = 74; // Match min-h-[74px]
    const baseFontSize = 16;
    const ghostWidth = baseWidth * (effectiveScale / 100);
    const ghostHeight = baseHeight * (effectiveScale / 100);
    const fontSize = baseFontSize * (effectiveScale / 100);
    ghost.style.width = `${ghostWidth}px`;
    ghost.style.height = `${ghostHeight}px`;
    ghost.style.fontSize = `${fontSize}px`;
    ghost.style.border = `2px solid ${item.zoneColor}`;
    ghost.style.display = 'flex';
    ghost.style.alignItems = 'center';
    ghost.style.justifyContent = 'center';
    ghost.innerText = item.zoneBedName ?? '';
    ghost.style.opacity = '1';
    ghost.style.borderRadius = '8px';
    ghost.style.fontSize = '16px';
  };
  const handleDragStartEvent = (e: React.DragEvent<HTMLDivElement>) => {
    if (!isDraggable) return;
    setIsDragging(true);
    handleDragStart(item);
    onDragStartUpdate(
      fieldStatus.hospitalId as string,
      item.patient?.id as string,
      fieldStatus.currentUser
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

  // 진단명 -> 없으면 -> 증상
  const displayDiagnosis = item.patient?.diagnosis?.trim()
    ? item.patient.diagnosis
    : item.patient?.symptoms?.trim()
      ? item.patient.symptoms
      : null;

  return (
    <div
      data-key={`${item.bedId}-${item.zoneBedName}`}
      className={cn(
        // default css
        // 'max-w-44 max-h-40',
        `truncate text-sm flex flex-col relative outline-1 outline`,
        `min-w-[94px] max-w-[160px]
        max-h-[180px]
        sm:min-w-[80px] sm:max-w-[160px]
        md:min-w-[88px] md:max-w-[180px]`,
        ` ${isZoneDimmed ? 'opacity-30 pointer-events-none' : 'opacity-100'} transition-opacity duration-300 ease-in-out`,
        hasPatient
          ? 'bg-[#717171] shadow-[3px_3px_10px_rgba(0,0,0,0.2)] dark:bg-[#717171] dark:shadow-[3px_3px_10px_rgba(0,0,0,0.2)]'
          : 'dark:bg-[#404040]',
        // 2. 어떤 병상을 드래그 했는지
        draggedItem === item &&
          '!outline-2 !outline-black !outline-dashed ring-[4px] ring-white !ring-offset-[-0.5px] !outline-offset-1',

        // 3. 빈 병상으로 드래그 했을 시 해당 병상의 UI
        dragOverTarget === item &&
          !item.patient &&
          // 'outline-2 ring-2 !ring-red-800 outline-dashed !outline-white ring-offset-0 outline-offset-1',
          '!outline-2 !outline-white !outline-dashed ring-[4px] ring-red-800 !ring-offset-0 !outline-offset-1',

        //4. 환자가 있는 병상으로 드래그 했을 시 ui
        dragOverTarget === item && item.patient && '!bg-black opacity-20',

        // 5. 누군가가 드래그 하고 있을 시 UI (실시간)
        editingByOther &&
          '!bg-[#707070] !dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] opacity-60 !outline-2 !outline-white',
        editingByOther && 'pointer-events-none',
        // 6. 예약환자일 때 UI
        isReferPatientCodeId(
          item.patient?.locationCodeId ?? null,
          item.patient?.referCodeId ?? null
        ) && 'dark:bg-[#404040]'
      )}
      style={getItemStyles()}
      draggable={isDisabled || fieldStatus.disabled}
      onDoubleClick={() => {
        if (!isAccessPermissions(item.patient || null)) {
          return;
        }
        if (onOpenEditableSpecialNotesModal) {
          onOpenEditableSpecialNotesModal?.();
        }
        if (onOpenRegisterPatientModal) {
          onOpenRegisterPatientModal?.();
        }
      }}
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
      <div className='flex items-center'>
        <h5 className='text-left !pl-1 font-bold text-[13px]' style={getHeaderStyles()}>
          {item.zoneName}
          {item.bedName}
        </h5>
        {/* 특이사항 있는 경우 병상번호 옆에 text */}
        {item.patient?.specialNotes && item.patient.specialNotes.length > 0 && (
          <span
            className='block text-[12px] text-right font-medium leading-5 w-full max-w-full truncate pr-2 overflow-hidden text-ellipsis'
            style={{
              color: '#F67968',
              maxWidth: '100%', // 부모 기준으로 자를 수 있게
              display: 'inline-block', // or block (inline은 truncate 적용 안 됨)
              overflow: 'hidden',
              whiteSpace: 'nowrap',
              textOverflow: 'ellipsis',
              fontWeight: 600,
              textShadow: `
              -1px -1px 0 #000,  
               1px -1px 0 #000,
              -1px  1px 0 #000,
               1px  1px 0 #000
            `
            }}>
            {/* {matchedStatusKeyword} 병상 옆에는 키워드만 출력 */}
            {item.patient?.specialNotes}
          </span>
        )}
      </div>
      {/* 환자 이름이 없으면 의뢰자의 etcName 또는 hospital이름 표기 referrerName에 병원이름이 들어가는 경우도 있음 referrerCodeId가 50인 경우 referrerName에 병원이름이 들어있고 50이 아니면 referrerEtchName */}
      <div className='text-center text-sm px-1 h-full grid place-content-center justify-center truncate dark:text-gray-300'>
        <div className='flex flex-col justify-start items-center h-full min-h-[40px] w-full truncate'>
          <span className='block truncate whitespace-nowrap overflow-hidden text-ellipsis w-full max-w-full font-bold'>
            {displayName}
          </span>
          {displayDiagnosis && (
            <span className='block truncate whitespace-nowrap overflow-hidden text-ellipsis w-full max-w-full !text-[12px]'>
              {displayDiagnosis}
            </span>
          )}
        </div>
      </div>
      {/* 금지 아이콘 오버레이 (환자가 있는 상태에서 드래그 오버 중일 때만) */}
      {dragOverTarget === item && item.patient && (
        <span
          className={cn(
            'absolute inset-0 flex items-center justify-center z-10 pointer-events-none'
          )}>
          <Ban size={30} />
        </span>
      )}
      <div
        ref={ghostRef}
        style={{
          position: 'absolute',
          top: -99999, // 화면 안에 위치 (보이지 않도록 투명도 조정)
          left: -99999,
          opacity: 0, // 사용자에게 안 보임
          pointerEvents: 'none', // 이벤트 방지
          zIndex: -1 // 다른 요소에 영향 없도록
        }}
      />
    </div>
  );
};
