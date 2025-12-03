import {
  ASSIGNED_FILTER_KEY,
  removeBedPageAssignedBedZoneColumnFilter,
  setBedPageAssignedGlobalColumnFilter,
  useBedPageAssignedGlobalColumnFilterStore
} from '@/pages/bed/state/store/assigned-room/use-assigned-global-column-filter-store';
import { sessionStorageUtil } from '@/utils/storage-utils';
import { ColumnFiltersState } from '@tanstack/react-table';
import { useEffect } from 'react';
import { DataTableUniqueFilterItem } from './data-table-unique-filter-item';

interface DataTableUniqueFilterProps {
  uniquelist: string[];
}

export const DataTableUniqueFilter = ({
  uniquelist
}: DataTableUniqueFilterProps) => {
  const columnFilters = useBedPageAssignedGlobalColumnFilterStore(
    (state) => state.columnFilters
  );

  useEffect(() => {
    const stored =
      sessionStorageUtil.get<ColumnFiltersState>(ASSIGNED_FILTER_KEY);
    if (!stored && uniquelist.length > 0) {
      // 세션스토리지에 값이 없고, 리스트가 존재한다면 전체 체크로 초기화
      uniquelist.forEach((zoneName) => {
        setBedPageAssignedGlobalColumnFilter(zoneName);
      });
    }
  }, [uniquelist]);

  const isItemChecked = (value: string) =>
    columnFilters.some(
      (f) => f.id === 'bed' && Array.isArray(f.value) && f.value.includes(value)
    );

  // const isAllChecked = uniquelist.length > 0 && uniquelist.every(isItemChecked);

  const handleItemChange = (checked: boolean, value: string) => {
    if (checked) {
      setBedPageAssignedGlobalColumnFilter(value);
    } else {
      removeBedPageAssignedBedZoneColumnFilter(value);
    }
  };

  // const handleSelectAllChange = (checked: boolean) => {
  //   if (checked) {
  //     uniquelist.forEach((list) => setBedPageAssignedGlobalColumnFilter(list));
  //   } else {
  //     uniquelist.forEach((list) =>
  //       removeBedPageAssignedBedZoneColumnFilter(list)
  //     );
  //   }
  // };

  return (
    <div className='flex items-center justify-between dark:bg-[#3C3C40] dark:border dark:border-[#4D4D4D] px-3 py-2 rounded-sm'>
      <div className='flex items-center space-x-4'>
        <img src='/patient/images/filter.png' className='w-6' alt='필터' />
        {/* <div className='flex items-center space-x-2'>
          <DataTableUniqueFilterItem
            id='selectAll'
            isChecked={isAllChecked}
            onChange={handleSelectAllChange}
            label='전체'
            isLast={false}
          />
        </div> */}

        {uniquelist.map((item, index) => (
          <DataTableUniqueFilterItem
            key={item}
            id={item}
            isChecked={isItemChecked(item)}
            onChange={handleItemChange}
            label={item}
            isLast={index === uniquelist.length - 1}
          />
        ))}
      </div>
    </div>
  );
};
