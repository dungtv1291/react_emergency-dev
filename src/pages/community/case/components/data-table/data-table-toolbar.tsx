import { CaseDataTableColumnFilter } from './data-table-column-filter';
import { CaseDataTableSearchBar } from './data-table-search-bar';
import { CaseDataTableSearchCondition } from './data-table-search-condition';
import { CaseDataTableSelectDate } from './data-table-select-date';
interface CaseDataTableToolbarProps {
  onSearchChange: (value: string) => void;
  onEnabledChange: (value: boolean) => void;

  onSearchConditionChange: (value: string) => void;
  onPaginationChange: React.Dispatch<
    React.SetStateAction<{
      pageIndex: number;
      pageSize: number;
    }>
  >;
  onCaseTypeChange: (value: string) => void;
  caseType: string;
  searchCondition: string;
  searchKeyword: string;
  onDateSearchChange: (startDate: string, endDate: string) => void;
}
export const CaseDataTableToolbar = ({
  onSearchChange,
  onSearchConditionChange,
  onEnabledChange,
  onPaginationChange,
  onCaseTypeChange,
  onDateSearchChange,
  caseType,
  searchCondition,
  searchKeyword
}: CaseDataTableToolbarProps) => {
  return (
    <div className='flex items-center dark:bg-[#3C3C40] border border-solid-[#4D4D4D] rounded-md w-full mb-2 gap-3 justify-between'>
      <div className='flex items-center gap-3'>
        <CaseDataTableColumnFilter
          onCaseTypeChange={onCaseTypeChange}
          caseType={caseType}
        />
        <CaseDataTableSearchCondition
          onSearchConditionChange={onSearchConditionChange}
        />
        <CaseDataTableSearchBar
          onSearchChange={onSearchChange}
          onEnabledChange={onEnabledChange}
          onPaginationChange={onPaginationChange}
        />
      </div>
      <div className='flex justify-between gap-2 pr-2'>
        <CaseDataTableSelectDate
          caseType={caseType}
          searchCondition={searchCondition}
          searchKeyword={searchKeyword}
          onDateSearchChange={onDateSearchChange}
        />
      </div>
    </div>
  );
};
