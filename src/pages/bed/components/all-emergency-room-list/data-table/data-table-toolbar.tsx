import { ReturnResponseBedZoneShema } from '@/domain/bed/schema/bedZone-schema';
import { filterUniqueZones } from '@/pages/bed/utils/bed-zone-util';
import { DataTableFilter } from './data-table-filter';
import { DataTableUniqueFilter } from './data-table-unique-filter';

interface BedPageAllEmergencyRoomDataToolBarProps {
  bedZoneList: ReturnResponseBedZoneShema;
}
export const BedPageAllEmergencyRoomDataToolBar = ({
  bedZoneList
}: BedPageAllEmergencyRoomDataToolBarProps) => {
  const uniqueList = filterUniqueZones(bedZoneList);

  return (
    <div className='flex items-center dark:bg-[#222326]  gap-8'>
      <div className='basis-[60%]'>
        <DataTableUniqueFilter uniquelist={uniqueList} />
      </div>
      <div className='basis-[40%]'>
        <DataTableFilter />
      </div>
    </div>
  );
};
