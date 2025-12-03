import { Skeleton } from '@/components/ui/skeleton';
import { Table } from '@tanstack/react-table';
import { RotateCcw } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { useGlobalGetListQuery } from '@/global-state/query/use-global-get-list-query';
import { useFacetedFilter } from '../../hook/use-faceted-filter';

import { PatientVOSchema } from '@/domain/patient/schema/patientVO-schema';
import { useSharedFilter } from '../../hook/use-shared-filter';
import DataTableFacetedFilter from './data-table-faceted-filter';
import { DataTableGlobalFilter } from './data-table-global-filter';

interface DataTableToolbarProps<TData> {
  table: Table<TData>;
  onFilterStart?: (action: string) => void;
}

export default function DataTableToolbar<TData extends PatientVOSchema>({
  table,
  onFilterStart
}: DataTableToolbarProps<TData>) {
  const { globalState, isLoadingGlobalState } = useGlobalGetListQuery();
  const NEEDS_TREATMENT_LABEL_ORDER = ['의뢰', '수용', '자원', 'ER', '특이'];
  const NOT_NEEDS_TREATMENT_LABEL_ORDER = ['퇴실', '불가', '접수취소', '안옴'];

  const {
    NEEDS_TREATMENT,
    NOT_NEEDS_TREATMENT,
    filterColumnsIds,
    getFilterOptions,
    sortByLabelOrder
  } = useFacetedFilter({
    globalState
  });
  const {
    handleResetFilters,
    handleValueChange,
    sharedFilterValues,
    NEEDS_TREATMENT_STORAGE_KEY,
    NOT_NEEDS_TREATMENT_STORAGE_KEY
  } = useSharedFilter({
    table,
    filterColumnsIds,
    getFilterOptions,
    needsTreatmentOptions: NEEDS_TREATMENT,
    notNeedsTreatmentOptions: NOT_NEEDS_TREATMENT,
    onFilterStart,
    isLoadingGlobalState
  });

  if (isLoadingGlobalState)
    return (
      <div className='flex items-center justify-between'>
        <Skeleton className='w-full h-14' />
      </div>
    );
  // 공유된 필터 상태 (sessionStorage에서 초기값 가져오기)

  return (
    <div
      className='flex items-center dark:bg-[#3C3C40] border border-solid-[#4D4D4D] lg:p-2 lg:py-1
    p-2 rounded w-full [&_h4]:text-sm [&_h4]:mr-1 lg:gap-5'>
      {/* 필터 , 초기화 검색 전체 묶음 */}
      <div className='flex items-center w-full'>
        <div className='flex items-center w-full'>
          <img
            src='/patient/images/filter.png'
            alt='filter'
            className='lg:w-7 w-4 mr-2 xl:mr-0'
          />
          {/* 진료필요 , 불필요 묶음 */}
          <div className='flex flex-1 items-center pl-1 w-full gap-2 xl:gap-4'>
            <div className='lg:ml-2 dark:text-gray-300'>
              {table.getColumn('refer') && (
                <DataTableFacetedFilter
                  options={sortByLabelOrder(
                    NEEDS_TREATMENT,
                    NEEDS_TREATMENT_LABEL_ORDER
                  )}
                  title='진료필요'
                  storageKey={NEEDS_TREATMENT_STORAGE_KEY}
                  sharedFilterValues={sharedFilterValues}
                  handleValueChange={handleValueChange}
                  onFilterStart={onFilterStart}
                />
              )}
            </div>
            <div className='xl:ml-6 lg:ml-4 dark:text-gray-300'>
              {table.getColumn('location') && (
                <DataTableFacetedFilter
                  storageKey={NOT_NEEDS_TREATMENT_STORAGE_KEY}
                  options={sortByLabelOrder(
                    NOT_NEEDS_TREATMENT,
                    NOT_NEEDS_TREATMENT_LABEL_ORDER
                  )}
                  title='진료불필요'
                  sharedFilterValues={sharedFilterValues}
                  handleValueChange={handleValueChange}
                  onFilterStart={onFilterStart}
                />
              )}
            </div>
          </div>
        </div>
        {/* 초기화 검색 묶음 */}
        <div className='flex items-center lg:gap-2 gap-1 justify-end'>
          <div>
            <Button
              className='dark:bg-[#444444] dark:text-gray-300 text-sm rounded-sm px-2 lg:h-8 h-7 xl:w-[120px]'
              onClick={() => {
                if (onFilterStart) onFilterStart('필터 초기화');
                handleResetFilters();
              }}>
              <RotateCcw className='dark:text-white opacity-60' />
              <span className='opacity-70'>초기화</span>
            </Button>
          </div>
          <DataTableGlobalFilter table={table} onFilterStart={onFilterStart} />
        </div>
      </div>
    </div>
  );
}
