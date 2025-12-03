import { BedPageAllRoomGridManagement } from './bedPage-bed-grid-management';

import {
  BedListPatientSchema,
  ResponseBedListPatientSchema
} from '@/domain/bed/schema/bedList-schema';
import { BedPageBedZoneSchema } from '@/domain/bed/schema/bedZone-schema';
import {
  draggableSchema,
  DraggableSchema
} from '@/domain/bed/schema/draggable-schema';
import { validateAndMap } from '@/domain/bed/utils/draggable-utils';
import { cn } from '@/lib/utils';
import { Minus, Plus } from 'lucide-react';
import { useAllEmergencyMapViewScale } from '../../hooks/map-view/use-all-emergency-mapView-scale';
import { BedPageDraggableV2List } from './bedPage-draggable-V2-list';
import { useEffect } from 'react';

interface MapViewProps {
  bedList: ResponseBedListPatientSchema;
  bedZoneList: BedPageBedZoneSchema[];
  isExpandedTable: boolean;
}
/**
 *
 * @todo 승연님이랑 리렌더링 최적화 같이 하기
 * 승연님 REACT 설명해주기 - 리렌더링 & DOM의 렌더링 순서 -> 리액트 렌더링
 */
export const BedPageMapView = ({
  bedList,
  bedZoneList,
  isExpandedTable
}: MapViewProps) => {
  const { handleZoom, mapViewScaleRef, scale } = useAllEmergencyMapViewScale();

  const validatedBedList = validateAndMap(
    bedList,
    draggableSchema,
    (item) => item.useAt === 'Y',
    (item) => item as BedListPatientSchema & DraggableSchema
  );

  // set scale to 55 when table is collapsed
  useEffect(() => {
    if (!isExpandedTable && scale === 55) {
      mapViewScaleRef.current?.scrollTo({
        top: 0
      });
    }
  }, [isExpandedTable, scale]);

  return (
    <div className='h-full max-h-full relative overflow-hidden custom-scrollbar'>
      <div
        ref={mapViewScaleRef}
        className={cn(
          'overflow-auto h-full ',
          (!isExpandedTable && scale === 55) ? 'overflow-hidden' : 'overflow-auto'
        )}>
        {/* ZOOM Button */}
        <div className='absolute bottom-10 z-10 lg:left-5 left-1  flex items-center justify-center gap-2 bg-black border border-black rounded-xl w-28 h-8'>
          <button
            className='bg-[#b3b3b3] rounded-full w-4 h-4 flex items-center justify-center text-black'
            onClick={() => handleZoom(5)}>
            <Plus size={14} />
          </button>
          <span className='text-white'>{scale}%</span>
          <button
            className='bg-[#b3b3b3] rounded-full w-4 h-4 flex items-center justify-center text-black'
            onClick={() => handleZoom(-5)}>
            <Minus size={14} />
          </button>
        </div>
        {/* 확대/축소 대상 */}
        <div
          className={cn(
            'transition-transform duration-300 ',
            scale > 100 ? 'pl-0 py-4' : 'pl-2 py-3'
          )}
          style={{
            transform: `scale(${scale / 100})`,
            transformOrigin: 'top left',
            display: 'inline-block',
            paddingRight: '10px'
          }}>
          <BedPageAllRoomGridManagement
            bedList={bedList}
            bedZoneList={bedZoneList}>
            <BedPageDraggableV2List
              bedList={validatedBedList}
              bedZoneList={bedZoneList}
              scale={scale}
            />
          </BedPageAllRoomGridManagement>
        </div>
      </div>
    </div>
  );
};
