import { cn } from '@/lib/utils';
import { useBedPageAssignedGlobalColumnFilterStore } from '../../state/store/assigned-room/use-assigned-global-column-filter-store';

import {
  BedListPatientSchema,
  ResponseBedListPatientSchema,
  bedPageNonNullIdPatientVOArraySchema,
} from '@/domain/bed/schema/bedList-schema';
import { ReturnResponseBedZoneShema } from '@/domain/bed/schema/bedZone-schema';
import {
  PatientVOSchema,
  ResponsePatientVOSchema
} from '@/domain/patient/schema/patientVO-schema';
import { useAssignedGroupedPatient } from '../../hooks/use-assigned-grouped-patient';
import { AssignedPatientDataTableContainer } from './assigned-patient-data-table-container';
import { BedPageAssignedMapAndTableView } from './bedPage-Assigned-map-view';
import { BedPageAssignedRoomDataTableToolbar } from './data-table/data-table-toolbar';
import {
  useBedPageAssignedGlobalExpandStore,
  setBedPageAssignedGlobalExpand
} from '../../state/store/assigned-room/use-assigned-global-expand-store';
import { bedListDownloadQueryOption } from '../../state/query/query-option/query-option-fetch-bedPage-bedZone-download';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
interface AssignedRoomListProps {
  bedList: ResponseBedListPatientSchema;
  referredPatients: ResponsePatientVOSchema;
  bedZoneList: ReturnResponseBedZoneShema;
}

export const AssignedRoomList = ({
  bedList,
  bedZoneList,
  referredPatients
}: AssignedRoomListProps) => {
  const queryClient = useQueryClient();
  const isExpanded = useBedPageAssignedGlobalExpandStore(
    (state) => state.isExpanded
  );

  const columnFilter = useBedPageAssignedGlobalColumnFilterStore(
    (state) => state.columnFilters
  )[0];

  const { groupByZonePatient, groupByZoneReferredPatient } =
    useAssignedGroupedPatient({
      bedList,
      referredPatients,
      bedZoneList
    });

  const isMultipleZones = Array.isArray(columnFilter?.value);
  const filteredPatient =
    isMultipleZones &&
    columnFilter?.value &&
    (columnFilter.value as string[]).length > 0
      ? (columnFilter.value as string[])
          .map(
            (zone: string) =>
              groupByZonePatient.get(zone)?.beds ??
              ([] as BedListPatientSchema[])
          )
          .flat()
      : (groupByZonePatient.get(columnFilter?.value as string)?.beds ??
        ([] as BedListPatientSchema[]));

  const filteredReferredPatient =
    isMultipleZones &&
    columnFilter?.value &&
    (columnFilter.value as string[]).length > 0
      ? (columnFilter.value as string[])
          .map(
            (zone: string) =>
              groupByZoneReferredPatient.get(zone)?.beds ??
              ([] as PatientVOSchema[])
          )
          .flat()
      : (groupByZoneReferredPatient.get(columnFilter?.value as string)?.beds ??
        ([] as PatientVOSchema[]));

  const handleDownloadClick = async () => {
    const validatedData = bedPageNonNullIdPatientVOArraySchema.parse(filteredPatient);
    if (validatedData.length === 0) {
      toast.info('조회된 인계사항이 없습니다.');
      return;
    }
    const params = new URLSearchParams();
    if (Array.isArray(columnFilter?.value) && columnFilter?.value.length > 0) {
      (columnFilter.value as string[]).forEach((zone) => {
        params.append('zoneFilter', zone);
      });
    }
    const link = await queryClient.fetchQuery({
      ...bedListDownloadQueryOption(params ? params.toString() : '')
    });
    if (link) {
      const a = document.createElement('a');
      a.href = link;
      a.setAttribute('download', 'download');
      a.click();
      a.remove();
    }
  };

  return (
    <div className='h-full flex flex-col mx-2 p-3 bg-[#222326] rounded-sm'>
      {/* 컬럼필터 & 검색 필터 */}
      <BedPageAssignedRoomDataTableToolbar bedZoneList={bedZoneList} />
      <div className='h-[calc(100vh-11.5rem)] flex flex-col dark:bg-[#222326] overflow-hidden !mt-1'>
        {/* dnd & referred patient table */}
        <div className='flex-1 overflow-hidden'>
          <BedPageAssignedMapAndTableView
            miniMapList={bedList}
            miniMapBedZoneList={bedZoneList}
            bedList={filteredPatient}
            referredPatients={filteredReferredPatient}
          />
        </div>

        {/* assigned patient table */}
        <div
          className={cn(
            'flex flex-col transition-[height] duration-500 ease-in-out overflow-hidden min-h-0',
            isExpanded ? 'h-[calc(100%/2)]' : 'h-[90px]'
          )}>
          <div className='flex items-center justify-between py-2'>
            <div className='flex items-center space-x-2'>
              <span className='text-[13px] font-semibold text-gray-300'>
                병상 환자
              </span>
              <button
                onClick={() => setBedPageAssignedGlobalExpand(!isExpanded)}
                className='flex items-center gap-1 text-xs text-[#8B8B8B]'>
                {isExpanded ? (
                  <img
                    src='/patient/images/ico_square-caret-down.png'
                    alt='arrow-down'
                  />
                ) : (
                  <img
                    src='/patient/images/ico_square-caret-up.png'
                    alt='arrow-up'
                  />
                )}
                {isExpanded ? '접기' : '열기'}
              </button>
            </div>
            <div className='flex items-center space-x-2'>
              <span className='text-[14px] text-[#8B8B8B] mr-2'>
                인계사항 다운로드
              </span>
              <button
                onClick={handleDownloadClick}
                className='bg-[#B3261E] p-1 rounded-sm text-white size-7 cursor-pointer hover:bg-[#8B1E1E] transition-colors'>
                <img
                  src='/patient/images/ico_down-to-bracket.png'
                  alt='download'
                />
              </button>
            </div>
          </div>
          <div className='flex-1 min-h-0'>
            <AssignedPatientDataTableContainer
              data={filteredPatient}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
