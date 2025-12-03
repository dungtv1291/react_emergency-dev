import { ReturnResponseBedZoneShema } from '@/domain/bed/schema/bedZone-schema';
import { DataTableFilter } from './data-table-filter';
import { DataTableUniqueFilter } from './data-table-unique-filter';
import { filterUniqueZones } from '@/pages/bed/utils/bed-zone-util';
interface BedPageAllEmergencyRoomDataToolBarProps {
  bedZoneList: ReturnResponseBedZoneShema;
}
export const BedPageAssignedRoomDataTableToolbar = ({
  bedZoneList
}: BedPageAllEmergencyRoomDataToolBarProps) => {
  const uniqueList = filterUniqueZones(bedZoneList);

  return (
    <div className='flex items-center dark:bg-[#222326] gap-8'>
      {/* 체크박스 */}
      <div className='basis-[60%]'>
        <DataTableUniqueFilter
          uniquelist={uniqueList}
        />
      </div>
      {/* 검색 필터 */}
      <div className='basis-[40%]'>
        <DataTableFilter />
      </div>
    </div>
  );
};
