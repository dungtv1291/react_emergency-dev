import { BedListPatientSchema } from '@/domain/bed/schema/bedList-schema';
import { isReferPatientCodeId } from '@/domain/utils/utils';
import { cn } from '@/lib/utils';

interface BediItemProps {
  originalBedId: string | null;
  bedList: BedListPatientSchema[];
  onSelectedBed: (bedId: BedListPatientSchema | null) => void;
  selectedBed: BedListPatientSchema | null;
}
export const BedItem = ({
  bedList,
  selectedBed,
  originalBedId,
  onSelectedBed
}: BediItemProps) => {
  return (
    <>
      {bedList.map((bed) => (
        <li
          className={cn(
            `truncate relative flex flex-col pb-[4px]`, // 기본
            'min-h-[44px] max-w-[140px] min-w-[60px] max-h-[100px]',
            `${
              bed.useAt !== 'Y'
                ? 'opacity-30 pointer-events-none'
                : 'opacity-100' // 사용중이 아닐 때
            }`,

            `${selectedBed?.bedId === bed.bedId ? 'ring-4 ring-red-600 !outline-2 !outline-dashed !outline-[#dddcdc] outline-offset-1 z-10' : 'dark:bg-[#404040]'}`, // 선택된 병상
            `${bed.patient ? 'pointer-events-none  bg-[#59595C] shadow-[3px_3px_10px_rgba(0,0,0,0.2)] dark:bg-[#717171] dark:shadow-[3px_3px_10px_rgba(0,0,0,0.2)]' : ''}`, // 환자가 있는 병상
            `${originalBedId === bed.bedId ? '!outline-2 !outline-[#444444] outline-offset-[1px] !outline-dashed ring-2 ring-white ring-offset-2' : ''}`, // 기존 병상,

            // 예약환자일 때 UI
            isReferPatientCodeId(
              bed.patient?.locationCodeId ?? null,
              bed.patient?.referCodeId ?? null
            ) && 'dark:bg-[#404040]'
          )}
          style={{
            gridColumn: `${bed.colIndex! + 1} / span ${bed.colSpan!}`,
            gridRow: `${bed.rowIndex! + 1} / span ${bed.rowSpan!}`,
            textAlign: 'center',
            outline: `1px solid ${bed.zoneColor}`,
            borderRadius: '6px'
          }}
          key={bed.bedId}
          onClick={() => onSelectedBed(bed)}>
          {originalBedId === bed.bedId && (
            <span className='absolute right-0 bottom-0 text-[10px] bg-[#e2e2e2] p-[2px] w-9 rounded-sm text-black'>
              현재
            </span>
          )}
          {selectedBed?.bedId === bed.bedId && (
            <span
              className='absolute right-0
             bottom-0 w-9 text-[10px] block bg-red-700 rounded-sm p-[2px]'>
              이동
            </span>
          )}
          <div
            className={cn(
              `${bed.patient ? 'pointer-events-none text-left pl-1 flex flex-col h-full' : 'text-left pl-1 opacity-50'}`
            )}>
            <span
              className={`${bed.zoneColor} text-xs text-left mt-[2px]`}
              style={{
                // color 변경
                color: bed?.zoneColor ? bed.zoneColor : ''
              }}>
              {bed.zoneBedName}
            </span>
            {bed.patient && (
              <img
                src={
                  bed.patient.specialNotes &&
                  bed.patient.specialNotes.length > 0
                    ? 'patient/images/user-special.png'
                    : 'patient/images/user-large.svg'
                }
                alt='환자 상태'
                width={14}
                height={14}
                className='ml-auto mr-2 mt-auto pb-[2px]'
              />
            )}
          </div>
        </li>
      ))}
    </>
  );
};

//

// rowSpan :2  colSpan :2 -> 14
// rowSpan : 3 colSpan : 2 -> 14
// rowSpan : 5 colSpan : 3
