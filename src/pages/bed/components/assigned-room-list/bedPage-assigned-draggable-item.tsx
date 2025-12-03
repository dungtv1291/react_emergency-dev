import { BedListPatientSchema } from '@/domain/bed/schema/bedList-schema';
import { DraggableSchema } from '@/domain/bed/schema/draggable-schema';
import { usePatientFieldDisabled } from '@/domain/patient/hooks/use-patient-field-disabled';
import { STATUS } from '@/domain/patient/schema/supabase-patient-field-schema';
import { isReferPatientCodeId } from '@/domain/utils/utils';
import { cn } from '@/lib/utils';
import { Ban } from 'lucide-react';
import React from 'react';
import { useCheckPatientAccessPermissions } from '../../hooks/check-patient-access-permissions';

interface BedPageAssignedDraagableItemProps<T> {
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
    updater_id: string,
    updater_name: string | null
  ) => void;
  onDropUpdate: (
    hospitalId: string,
    updater_id: string,
    updater_name: string | null
  ) => void;
  onDragEndUpdate: (
    hospitalId: string,
    updater_id: string,
    updater_name: string | null,
    fieldStatus: STATUS
  ) => void;

  onOpenRegisterPatientModal?: () => void;
  onOpenEditableSpecialNotesModal?: () => void;
}
const getItemStyles = (item: BedListPatientSchema & DraggableSchema) => {
  return {
    textAlign: 'center' as const,
    outline: `1px solid ${item.zoneColor}`,
    borderRadius: '6px'
  };
};

const getHeaderStyles = (item: BedListPatientSchema & DraggableSchema) => ({
  padding: '2px',

  color: item.zoneColor ?? '' //todo 삭제하기
});

export const BedPageAssignedDraagableItem = <
  T extends DraggableSchema & BedListPatientSchema
>({
  scale,
  item,
  draggedItem,
  dragOverTarget,
  handleDragStart,
  handleDragOver,
  handleDragLeave,
  handleDragEnd,
  onDragStartUpdate,
  onDropUpdate,
  onDragEndUpdate,

  onOpenRegisterPatientModal,
  onOpenEditableSpecialNotesModal
}: BedPageAssignedDraagableItemProps<T>) => {
  const { isAccessPermissions } = useCheckPatientAccessPermissions();
  const ghostRef = React.useRef<HTMLDivElement | null>(null);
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
      ghostRef.current = null;
    };
  }, []);
  {
    /* 환자 이름이 없으면 의뢰자의 etcName 또는 hospital이름 표기 referrerName에 병원이름이 들어가는 경우도 있음 referrerCodeId가 50인 경우 referrerName에 병원이름이 들어있고 50이 아니면 referrerEtchName */
  }
  const hasPatient = !!item.patient;
  const isDraggable = hasPatient && !fieldStatus.disabled;
  const displayName = (() => {
    if (!item.patient) return null;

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

  const editingByME = hasPatient && isDragging && !fieldStatus.disabled; // 내가 편집 중
  const editingByOther = hasPatient && isDragging && fieldStatus.disabled; // 다른 사용자가 편집

  const updateGhostStyles = () => {
    const ghost = ghostRef.current;
    if (!ghost) return;

    const effectiveScale = scale > 0 ? scale : 100;
    const baseWidth = 100; // Match min-w-[100px]
    const baseHeight = 70; // Match min-h-[70px]
    const baseFontSize = 16;
    const ghostWidth = baseWidth * (effectiveScale / 100);
    const ghostHeight = baseHeight * (effectiveScale / 100);
    const fontSize = baseFontSize * (effectiveScale / 100);
    ghost.style.width = `${ghostWidth}px`;
    ghost.style.height = `${ghostHeight}px`;
    ghost.style.border = `2px solid ${item.zoneColor}`;
    ghost.style.display = 'flex';
    ghost.style.alignItems = 'center';
    ghost.style.justifyContent = 'center';
    ghost.innerText = item.zoneBedName ?? '';
    ghost.style.opacity = '1';
    ghost.style.borderRadius = '8px';
    ghost.style.fontSize = `${fontSize}px`;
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

  // 진단명 -> 없으면 -> 증상
  const displayDiagnosis = item.patient?.diagnosis?.trim()
    ? item.patient.diagnosis
    : item.patient?.symptoms?.trim()
      ? item.patient.symptoms
      : null;
  return (
    <li
      style={getItemStyles(item)}
      className={cn(
        'truncate text-sm flex flex-col relative p-1',
        'min-h-[70px] min-w-[100px]', // 최솟값 고정 크기
        draggedItem === item
          ? 'cursor-grabbing !outline !outline-2 !outline-white'
          : '',
        dragOverTarget === item && item.patient ? '!bg-black' : '',
        dragOverTarget === item && item.patient
          ? 'cursor-not-allowed !opacity-25'
          : '',
        /* 빈병상에서 드래그앤드롭할때 시각적효과 추가  */
        dragOverTarget === item &&
          !item.patient &&
          '!outline-2 !outline-white !outline-dashed ring-[4px] ring-red-800 !ring-offset-0 !outline-offset-1',
        `${editingByME ? '!outline-2 !outline-black !outline-dashed ring-[4px] ring-white !ring-offset-[-0.5px] !outline-offset-1' : ''}`,
        `${editingByOther ? '!dark:bg-[#5f5f5f] !dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] opacity-60 !outline-2 !outline-white' : ''}`,

        hasPatient
          ? 'bg-[#717171] shadow-[3px_3px_10px_rgba(0,0,0,0.2)] dark:bg-[#717171] dark:shadow-[3px_3px_10px_rgba(0,0,0,0.2)]'
          : 'dark:bg-[#404040]', // 환자가있는병상 없는병상 배경색 추가
        editingByOther && 'pointer-events-none',

        // 예약환자인 경우 조건부 UI
        isReferPatientCodeId(
          item.patient?.locationCodeId ?? null,
          item.patient?.referCodeId ?? null
        ) && 'dark:bg-[#404040]',
      )}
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
      onDrop={() => {
        onDropUpdate(
          fieldStatus.hospitalId as string,
          fieldStatus.currentUser,
          fieldStatus.updaterName ?? null
        );
      }}
      onDragEnd={() => {
        if (ghostRef.current) {
          ghostRef.current.style.width = 'unset';
          ghostRef.current.style.height = 'unset';
        }
        if (!isDraggable) return;

        setIsDragging(false);
        handleDragEnd();
        onDragEndUpdate(
          fieldStatus.hospitalId as string,
          fieldStatus.currentUser,
          fieldStatus.updaterName ?? null,
          fieldStatus.status
        );
      }}>
      <div className='flex items-center'>
        <h5
          style={getHeaderStyles(item)}
          className='text-left !pl-[2px] font-bold text-[13px]'>
          {item.zoneName}
          {item.bedName}
        </h5>
        {/* 특이사항 있는 경우 병상번호 옆에 text */}
        {item.patient?.specialNotes &&
          item.patient?.specialNotes.length > 0 && (
            <span
              className='text-[12px] text-right font-medium leading-5 w-full truncate pr-1'
              style={{
                color: '#FF7D6C',
                maxWidth: '100%', // 부모 기준으로 자를 수 있게
                display: 'inline-block', // or block (inline은 truncate 적용 안 됨)
                overflow: 'hidden',
                whiteSpace: 'nowrap',
                textOverflow: 'ellipsis',
                /*   textDecoration: 'underline', */
                /*   textDecorationColor: item.zoneColor, */
                /*   backgroundColor: 'black', */
                fontWeight: 600,
                /*  mixBlendMode: 'screen', */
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
      <div className='mt-1 flex flex-col text-center leading-tight text-sm px-[2px] dark:text-gray-300'>
        <span className='block truncate whitespace-nowrap overflow-hidden text-ellipsis font-bold'>
          {displayName}
        </span>
        {/* todo => 이름 밑에 증상 text 수정예정 */}
        {displayDiagnosis && (
          <span className='block truncate whitespace-nowrap overflow-hidden text-ellipsis text-[12px]'>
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
    </li>
  );
};
