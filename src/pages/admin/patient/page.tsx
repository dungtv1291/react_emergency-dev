import { DataTableSkeleton } from '@/components/@global/global-data-table-skeleton';
import { useGlobalGetListQuery } from '@/global-state/query/use-global-get-list-query';
import React from 'react';
import { createAdminColumnDefs } from './components/table/column-def';
import { ManageTransferPatientDataTable } from './components/table/data-table';
import usePagination from './hooks/use-pagination';
import useSearchTransferPatient from './hooks/use-search-transfer-patient';
import { useFetchPageCountQuery } from './state/query/use-fetch-page-count-query';
import { useFetchTransferPatientQuery } from './state/query/use-fetch-transfer-patient-query';
import { UserPen } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

/**
 *
 * @todo
 * QueryKey {} 형태로 바꾸기
 */
export default function AdminPatientTransferPage() {
  const { globalState, isLoadingGlobalState } = useGlobalGetListQuery();
  const { onPagination, pagination } = usePagination();
  const {
    searchKeyword,
    onSearchChange,
    startDate,
    endDate,
    onDateSearchChange
  } = useSearchTransferPatient();

  const { data, isLoading, isError, refetch } = useFetchTransferPatientQuery({
    firstIndex: pagination.pageIndex * pagination.pageSize,
    recordSize: pagination.pageSize,
    searchKeyword: searchKeyword,
    startDate: startDate,
    endDate: endDate
  });
  const {
    data: rowCount,
    isLoading: countLoading,
    isError: countError,
    refetch: refetchCount
  } = useFetchPageCountQuery({
    searchKeyword: searchKeyword,
    startDate: startDate,
    endDate: endDate
  });

  const columnDefs = React.useMemo(
    () =>
      isLoadingGlobalState || isLoading
        ? createAdminColumnDefs(globalState).map((columns) => ({
            ...columns,
            cell: () => <Skeleton className='h-[35px] rounded-sm ' />
          }))
        : createAdminColumnDefs(globalState),
    [isLoadingGlobalState, isLoading, data]
  );

  if (isLoading || countLoading) return <DataTableSkeleton columnCount={10} />;
  if (isError || countError)
    return (
      <span
        role='button'
        onClick={() => {
          refetch();
          refetchCount();
        }}>
        다시 불러오기
        <UserPen />
      </span>
    );
  return (
    <ManageTransferPatientDataTable
      columns={columnDefs}
      data={data ?? []}
      rowCount={rowCount ?? 0}
      pagination={pagination}
      onPaginationChange={onPagination}
      onSearchChange={onSearchChange}
      searchKeyword={searchKeyword}
      onDateSearchChange={onDateSearchChange}
    />
  );
}
