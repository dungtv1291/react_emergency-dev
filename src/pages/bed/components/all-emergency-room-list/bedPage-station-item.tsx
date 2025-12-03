import { BedPageBedZoneSchema } from '@/domain/bed/schema/bedZone-schema';
import { cn } from '@/lib/utils';
import { ColumnFiltersState } from '@tanstack/react-table';

interface BedPagStationItem {
  draggable: boolean;
  station: BedPageBedZoneSchema;
  columnFilters: ColumnFiltersState;
}
export const BedPageStationitem = ({
  draggable,
  station,
  columnFilters
}: BedPagStationItem) => {
  const bedZoneFilters = columnFilters.filter((f) => f.id === 'bed');
  const isDimmed =
    bedZoneFilters.length === 0 ||
    !bedZoneFilters.some((f) => f.value === station.zoneName);

  return (
    <li
      className={cn(
        'pointer-events-none transition-opacity duration-300 ease-in-out pl-1',
        // 전체 선택시에만 dim 처리
        isDimmed ? 'opacity-30' : 'opacity-100'
      )}
      draggable={draggable}
      style={{
        gridColumn: `${station.colIndex + 1} / span ${station.colSpan}`,
        gridRow: `${station.rowIndex + 1} / span ${station.rowSpan}`,
        textAlign: 'left',
        outline: `1px solid ${station.zoneColor}`,
        borderRadius: '6px'
      }}>
      <h5>{station.zoneName}</h5>
    </li>
  );
};
