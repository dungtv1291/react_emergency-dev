import { Skeleton } from '@/components/ui/skeleton';

import { useGlobalGetListQuery } from '@/global-state/query/use-global-get-list-query';
import { cn } from '@/lib/utils';
import React from 'react';

import {
  BedListPatientSchema,
  ResponseBedListPatientSchema
} from '@/domain/bed/schema/bedList-schema';
import { ReturnResponseBedZoneShema } from '@/domain/bed/schema/bedZone-schema';
import {
  draggableSchema,
  DraggableSchema
} from '@/domain/bed/schema/draggable-schema';
import { validateAndMap } from '@/domain/bed/utils/draggable-utils';
import { ResponsePatientVOSchema } from '@/domain/patient/schema/patientVO-schema';
import { Minus, Plus } from 'lucide-react';

import { useAssignsMapViewScale } from '../../hooks/map-view/use-assigns-mapView-scale';
import { BedPageAssignedRoomGridManagement } from './bedPage-assigned-bed-grid-management';
import { BedPageAssignedDraggableList } from './bedPage-assigned-draggable-list';
import { BedPageAssignedMiniMap } from './bedPage-assigned-mini-map';
import { createReferredPatientColumns } from './data-table/data-referrered-patient-table/column-defs';
import { AssignedReferredPatientDataTable } from './data-table/data-referrered-patient-table/data-table';
import { useFilterPatientManagementData } from '../../hooks/use-filter-patient-management-data';

interface BedPageAssignedMapViewProps {
  miniMapList: ResponseBedListPatientSchema;
  bedList: ResponseBedListPatientSchema;
  referredPatients: ResponsePatientVOSchema;
  miniMapBedZoneList: ReturnResponseBedZoneShema;
}

export const BedPageAssignedMapAndTableView = ({
  bedList,
  referredPatients,
  miniMapList,
  miniMapBedZoneList
}: BedPageAssignedMapViewProps) => {
  const { globalState, isLoadingGlobalState } = useGlobalGetListQuery();
  const { filterPatientManagementData } = useFilterPatientManagementData();
  const { handleZoom, innerContainerRef, outerScrollRef, scale } =
    useAssignsMapViewScale();
  const validatedBedList = validateAndMap(
    bedList,
    draggableSchema,
    (item) => item.useAt === 'Y',
    (item) => item as BedListPatientSchema & DraggableSchema
  ).sort((a, b) => {
    const nameA = a.bedName ?? '';
    const nameB = b.bedName ?? '';
    return nameA.localeCompare(nameB, undefined, { numeric: true });
  });

  const validatedMiniMapList = validateAndMap(
    miniMapList,
    draggableSchema,
    (item) => item.useAt === 'Y',
    (item) => item as BedListPatientSchema & DraggableSchema
  );
  const columns = React.useMemo(
    () =>
      isLoadingGlobalState
        ? createReferredPatientColumns(globalState).map((columns) => ({
            ...columns,
            cell: () => <Skeleton className='h-[35px] rounded-sm ' />
          }))
        : createReferredPatientColumns(globalState),
    [isLoadingGlobalState]
  );

  // Filter data based on access permissions
  const filterData = React.useMemo(() => {
    return filterPatientManagementData(referredPatients);
  }, [referredPatients, globalState]);
  return (
    <div className='flex h-full overflow-hidden gap-8'>
      <div className='basis-[60%] space-y-4 flex-1 overflow-auto custom-scrollbar relative'>
        {/* 전체 미니맵 */}
        <BedPageAssignedMiniMap
          list={validatedMiniMapList}
          bedZoneList={miniMapBedZoneList}
        />

        {/* Zoom buttons */}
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
          ref={outerScrollRef}
          className='overflow-auto pb-1 h-[calc(100%-4rem)] focus-visible:outline-none focus-visible:ring-none'>
          <div className={cn('xl:mr-3 pt-2')}>
            <div
              ref={innerContainerRef}
              className={cn('px-2')}
              style={{
                transform: `scale(${scale / 100})`, // 스케일링 적용
                transformOrigin: 'top left', // 스케일링 기준점
                width: 'max-content',
                height: 'max-content',
                minWidth: `${100 / (scale / 100)}%`,
                minHeight: `${100 / (scale / 100)}%`
              }}>
              <BedPageAssignedRoomGridManagement bedList={validatedBedList}>
                {/* 병상 DnD */}
                <BedPageAssignedDraggableList
                  bedList={validatedBedList}
                  scale={scale}
                />
              </BedPageAssignedRoomGridManagement>
            </div>
          </div>
        </div>
      </div>
      {/* group별 병상예약환자 */}
      <div
        className='
        basis-[40%]
        [&_td]:py-2 
      '>
        <h4 className='pt-3 dark:text-gray-300'>병상 예약 환자</h4>
        <AssignedReferredPatientDataTable
          data={filterData}
          columns={columns}
        />
      </div>
    </div>
  );
};
