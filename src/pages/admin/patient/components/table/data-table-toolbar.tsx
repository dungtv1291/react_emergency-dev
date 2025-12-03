// import { CaseDataTableColumnFilter } from './data-table-column-filter';
// import { CaseDataTableSearchCondition } from './data-table-search-condition';

import { PageSize } from './data-table-page-size';
import { CaseDataTableSearchBar } from './data-table-search-bar';
import { AdminPatientDataTableSelectDate } from './data-table-select-date';
import { Table } from '@tanstack/react-table';

interface CaseDataTableToolbarProps<TData> {
  table: Table<TData>;
  onSearchChange: (value: string) => void;
  onDateSearchChange: (startDate: string, endDate: string) => void;

  onPaginationChange: React.Dispatch<
    React.SetStateAction<{
      pageIndex: number;
      pageSize: number;
    }>
  >;
  searchKeyword: string;

  // onEnabledChange: (value: boolean) => void;
  // onSearchConditionChange: (value: string) => void;
  // onCaseTypeChange: (value: string) => void;
  // caseType: string;
}
export const CaseDataTableToolbar = <TData,>({
  table,
  onSearchChange,
  onPaginationChange,
  onDateSearchChange,
  searchKeyword
  // onEnabledChange,
  // onSearchConditionChange,
  // onCaseTypeChange,
  // caseType
}: CaseDataTableToolbarProps<TData>) => {
  return (
    <div className='flex items-center dark:bg-[#3C3C40] border border-solid-[#4D4D4D] rounded-md w-full mb-2 gap-4 px-3 py-2 justify-between'>
      <div className='flex gap-2 pr-2'>
        <CaseDataTableSearchBar
          onSearchChange={onSearchChange}
          onPaginationChange={onPaginationChange}
          // onEnabledChange={onEnabledChange}
        />
      </div>
      <div className='flex gap-3 items-center'>
        <PageSize table={table} />
        <AdminPatientDataTableSelectDate
          searchKeyword={searchKeyword}
          onDateSearchChange={onDateSearchChange}
        />
      </div>
    </div>
  );
};
