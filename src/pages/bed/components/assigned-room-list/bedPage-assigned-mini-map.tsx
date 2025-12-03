import { Button } from '@/components/ui/button';
import { BedListPatientSchema } from '@/domain/bed/schema/bedList-schema';

import { ReturnResponseBedZoneShema } from '@/domain/bed/schema/bedZone-schema';
import { DraggableSchema } from '@/domain/bed/schema/draggable-schema';
import { calculateTotalGridSize } from '@/domain/bed/utils/draggable-utils';
import { cn } from '@/lib/utils';
import { Map, X } from 'lucide-react';
import React from 'react';
interface BedPageAssignedMiniMapProps
  extends React.HTMLAttributes<HTMLDivElement> {
  list: (BedListPatientSchema & DraggableSchema)[];
  bedZoneList: ReturnResponseBedZoneShema;
}

export const BedPageAssignedMiniMap = ({
  list,
  bedZoneList,
  className,
  ...props
}: BedPageAssignedMiniMapProps) => {
  const [open, setOpen] = React.useState(false);
  const { totalColumns, totalRows } = React.useMemo(
    () =>
      calculateTotalGridSize({
        bedList: list,
        bedZoneList
      }),
    [bedZoneList, list]
  );
  const getItemStyles = (bed: BedListPatientSchema & DraggableSchema) => {
    return {
      gridColumn: `${bed.colIndex + 1} / span ${bed.colSpan}`,
      gridRow: `${bed.rowIndex + 1} / span ${bed.rowSpan}`,
      textAlign: 'center' as const,
      outline: `1px solid ${bed.zoneColor}`,
      borderRadius: '6px',
      backgroundColor: bed.patient ? '#717171' : '#404040',
      opacity: bed.patient ? 1 : 0.6
    };
  };

  // 미니맵에 따른 병상 최대 크기를 정하고, 그에 따른 넘쳐나는 병상이 있다면(최대 height값)에서 넘쳐나면 overflow auto 처리
  return (
    <div {...props} className={cn(className)}>
      <Button
        onClick={() => setOpen(!open)}
        className='relative bg-[#343637] shadow-slate-900 text-white w-[108px] h-8 rounded-md text-sm mt-2 hover:bg-red-800'>
        <Map size={16} />
        전체 미니맵
      </Button>

      {open && (
        <div
          className='fixed top-14 left-4 w-full h-full text-sm z-30'
          onClick={() => setOpen(false)}>
          <Button className='relative top-[116px] left-[470px] z-10 rounded-full w-5 h-8 dark:bg-[#5f5f5f]'>
            <X />
          </Button>
          <ul
            onClick={(e) => e.stopPropagation()}
            className={cn(
              'bg-black grid absolute top-28 left-14 p-4 rounded-md w-[400px] overflow-auto h-80 custom-scrollbar',
              className
            )}
            style={{
              gridTemplateColumns: `repeat(${totalColumns}, 1fr)`,
              gridTemplateRows: `repeat(${totalRows}, 1fr)`,
              gap: '4px',
              gridAutoFlow: 'dense'
            }}>
            {list.map((bed) => {
              return (
                <li
                  className={cn(
                    `outline-1 outline-[${bed.zoneColor}]`,
                    `text-[${bed.zoneColor}]`,
                    'text-xs truncate w-10 leading-8 h-8'
                  )}
                  style={{
                    ...getItemStyles(bed),
                    color: bed.patient ? bed.zoneColor ?? '' : '#969696', //todo 삭제하기
                  }}
                  key={bed.bedId}>
                  {bed.zoneName}
                  {bed.bedName}
                </li>
              );
            })}

            {bedZoneList
              .filter((f) => !f.bedAvailable)
              .map((station) => {
                return (
                  <li
                    className={cn(
                      `outline-1 outline-[${station.zoneColor}]`,
                      `text-[${station.zoneColor}]`
                    )}
                    style={{
                      gridColumn: `${station.colIndex + 1} / span ${station.colSpan}`,
                      gridRow: `${station.rowIndex + 1} / span ${station.rowSpan}`
                    }}
                    key={station.zoneId}>
                    {station.zoneName}
                  </li>
                );
              })}
          </ul>
        </div>
      )}
    </div>
  );
};
