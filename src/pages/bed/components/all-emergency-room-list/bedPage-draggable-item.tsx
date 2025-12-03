import { BedListPatientSchema } from '@/domain/bed/schema/bedList-schema';
import { DraggableSchema } from '@/domain/bed/schema/draggable-schema';
import { usePatientFieldDisabled } from '@/domain/patient/hooks/use-patient-field-disabled';
import { STATUS } from '@/domain/patient/schema/supabase-patient-field-schema';
import { cn } from '@/lib/utils';
import { Ban } from 'lucide-react';

import React from 'react';

interface BedPageDraggableItemProps<T> {
  item: T;
  draggedItem: T | null;
  dragOverTarget: T | null;
  scale: number;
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
  zoneColIndex: number;
  zoneRowIndex: number;

  onOpenRegisterPatientModal?: () => void;
  onOpenEditableSpecialNotesModal?: () => void;
}

export const BedPageDraggableItem = <
  T extends DraggableSchema & BedListPatientSchema
>({
  item,
  dragOverTarget,
  draggedItem,
  scale,
  zoneColIndex = 0,
  zoneRowIndex = 0,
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
    const col = item.colIndex - zoneColIndex + 1;
    const row = item.rowIndex - zoneRowIndex + 1;
    return {
      gridColumn: `${col} / span ${item.colSpan}`,
      gridRow: `${row} / span ${item.rowSpan}`,
      textAlign: 'center' as const,
      outlineColor: item.zoneColor ?? '', // todo 삭재
      borderRadius: '6px',
      borderColor: draggedItem === item ? (item.zoneColor ?? '') : ''
    };
  };

  const getHeaderStyles = () => ({
    padding: '2px',
    color: item.zoneColor ?? ''
  });

  {
    /* 환자 이름이 없으면 의뢰자의 etcName 또는 hospital이름 표기 referrerName에 병원이름이 들어가는 경우도 있음 referrerCodeId가 50인 경우 referrerName에 병원이름이 들어있고 50이 아니면 referrerEtchName */
  }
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

  const editingByOther = hasPatient && isDragging && fieldStatus.disabled; //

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
  const displayDiagnosis = item.patient?.diagnosis
    ? item.patient.diagnosis.length > 0
      ? item.patient.diagnosis
      : item.patient.symptoms
        ? item.patient.symptoms
        : null
    : null;
  return (
    <div
      key={`${item.bedId}-${item.zoneName}${item.bedName}`}
      data-key={`${item.bedId}-${item.zoneName}${item.bedName}`}
      className={cn(
        // default css
        `truncate text-sm flex flex-col relative min-w-44 min-h-16 outline-1 outline`,
        `min-w-[94px] max-w-[160px] sm:min-w-[100px] sm:max-w-[140px] md:min-w-[110px] md:max-w-[160px]`,
        // 1.환자가 있는 병상 / 환자가 없는 병상 UI
        hasPatient
          ? 'bg-[#59595C] shadow-[3px_3px_10px_rgba(0,0,0,0.2)] dark:bg-[#59595C] dark:shadow-[3px_3px_10px_rgba(0,0,0,0.2)]'
          : 'dark:bg-[#404040]',

        // 2. 어떤 병상을 드래그 했는지
        draggedItem === item &&
        '!outline-black outline-dashed outline-offset-1 cursor-grab ring-2 ring-offset-1 ring-white dnd-custom',

        // 3. 빈 병상으로 드래그 했을 시 해당 병상의 UI
        dragOverTarget === item &&
        !item.patient &&
        'outline-2 ring-2 !ring-red-800 outline-dashed !outline-white ring-offset-0 outline-offset-1',

        //4. 환자가 있는 병상으로 드래그 했을 시 ui
        dragOverTarget === item && item.patient && '!bg-black opacity-20',

        // 5. 누군가가 드래그 하고 있을 시 UI (실시간)
        editingByOther &&
        '!bg-[#707070] !dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] opacity-60 !outline-2 !outline-white',
        editingByOther && 'pointer-events-none'
      )}
      style={getItemStyles()}
      draggable={isDisabled}
      onDoubleClick={() => {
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
        <h5 className='text-left !pl-1' style={getHeaderStyles()}>
          {item.zoneName}
          {item.bedName}
        </h5>
        {/* 특이사항 있는 경우 병상번호 옆에 text */}
        {item.patient?.specialNotes && item.patient.specialNotes.length > 0 && (
          <span
            className='text-xs text-right font-medium leading-5 w-full truncate pr-2'
            style={{
              color: '#FF7D6C',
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
      <div className='text-left text-sm  px-1 py-[2px]'>
        <span className='block truncate whitespace-nowrap overflow-hidden text-ellipsis'>
          {displayName}
        </span>
        {displayDiagnosis && (
          <span className='block truncate whitespace-nowrap overflow-hidden text-ellipsis'>
            {displayDiagnosis}
          </span>
        )}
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
