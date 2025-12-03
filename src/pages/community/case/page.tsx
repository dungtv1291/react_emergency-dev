import { DataTableSkeleton } from '@/components/@global/global-data-table-skeleton';
import { useCasePagination } from '@/domain/case/hooks/use-case-pagination';
import { useSearchQuery } from '@/domain/case/hooks/use-search-query';
import { caseMainCountSchema } from '@/domain/case/schema/case-main-count-schema';
import {
  CaseMainSchema,
  caseMainSchemaList
} from '@/domain/case/schema/case-main-schema';
import { useFetchSearchCaseCountQuery } from '@/domain/case/state/query/use-fetch-search-case-count-query';
import { useFetchSearchCaseListQuery } from '@/domain/case/state/query/use-fetch-search-case-list-query';
import { ColumnDef } from '@tanstack/react-table';
import React from 'react';
import { caseMainColumnDef } from './components/data-table/column-def';
import { CaseDataTable } from './components/data-table/data-table';

export const CasePage = () => {
  const { onPagination, pagination } = useCasePagination();
  const {
    searchKeyword,
    onSearchChange,
    searchCondition,
    onSearchConditionChange,
    caseType,
    shouldEnabled,
    onCaseTypeChange,
    onEnabledChange,
    startDate,
    endDate,
    onDateSearchChange
  } = useSearchQuery();
  const { data, isLoading, isError } = useFetchSearchCaseListQuery({
    caseType: caseType,
    searchCondition: searchCondition,
    searchKeyword: searchKeyword,
    recordCountPerPage: pagination.pageSize,
    pageParam: pagination.pageIndex + 1,
    enabled: shouldEnabled,
    startDate: startDate,
    endDate: endDate
  });

  const {
    data: rowCount,
    isLoading: countLoading,
    isError: countError
  } = useFetchSearchCaseCountQuery({
    caseType: caseType,
    searchCondition: searchCondition,
    searchKeyword: searchKeyword,
    recordCountPerPage: pagination.pageSize,
    pageParam: pagination.pageIndex + 1,
    enabled: shouldEnabled,
    startDate: startDate,
    endDate: endDate
  });

  React.useEffect(() => {
    if (data && rowCount) {
      onEnabledChange(false);
    }
  }, [data, rowCount]);
  const columns = React.useMemo(
    () => caseMainColumnDef as ColumnDef<CaseMainSchema>[],
    []
  );
  if (isLoading || countLoading)
    return <DataTableSkeleton columnCount={10} rowCount={10} />;
  if (isError || countError)
    return (
      <div>
        서버에러입니다. <br /> 잠시 후에 시도해 주세요
      </div>
    );

  const validatedData = caseMainSchemaList.parse(data);
  const validatedRowCount = caseMainCountSchema.parse(rowCount);
  return (
    <CaseDataTable
      caseType={caseType}
      searchCondition={searchCondition}
      searchKeyword={searchKeyword}
      data={validatedData}
      columns={columns}
      rowCount={validatedRowCount ?? 0}
      pagination={pagination}
      onPaginationChange={onPagination}
      onSearchChange={onSearchChange}
      onEnabledChange={onEnabledChange}
      onSearchConditionChange={onSearchConditionChange}
      onCaseTypeChange={onCaseTypeChange}
      onDateSearchChange={onDateSearchChange}
    />
  );
};
