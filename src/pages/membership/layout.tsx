import { MembershipPage } from './page';
import { useFetchMembershipListQuery } from '@/domain/membership/state/query/use-fetch-membership-list-query';
import { DataTableSkeleton } from '@/components/@global/global-data-table-skeleton';
import { useToolbarFilter, setToolbarFilter } from './store/toolbar-filter';
import { useEffect, useMemo } from 'react';

export const MembershipPageLayout = () => {
  const { pageNo, recordCountPerPage, searchCondition, searchKeyword } = useToolbarFilter();

  const { data, isLoading, refetch } = useFetchMembershipListQuery({ pageNo, recordCountPerPage, searchCondition, searchKeyword });

  useEffect(() => {
    if (data) { 
      setToolbarFilter({ totalPages: data.totalPages });
    }
  }, [data]);

  const dataList = useMemo(() => {
    return data?.data ?? [];
  }, [data]);

  if (isLoading) return <DataTableSkeleton columnCount={8} />;
  // if (error) return <div>Error: {error.message}</div>;

  return (
    <MembershipPage
      data={dataList}
      refetch={refetch}
    />
  );
};
