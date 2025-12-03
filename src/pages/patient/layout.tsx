import { Skeleton } from '@/components/ui/skeleton';
import { useGlobalGetListQuery } from '@/global-state/query/use-global-get-list-query';
import { clearTokensWithLogout } from '@/global-state/store/use-global-auth-store';
import React from 'react';
import { useFetchPatientBedListQuery } from '../../domain/patient/state/query/use-fetch-patient-bed-list-query';
import { useFetchPatientListQuery } from '../../domain/patient/state/query/use-fetch-patient-list-query';
import { createPatientColumns } from './components/data-table/column-defs';
import { PatientPage } from './page';
import { useFetchPatientDashboardQuery } from '@/domain/patient/state/query/use-fetch-patient-dashboard';

export const PatientPageLayout = () => {
  const { data, isLoading, error, refetch } = useFetchPatientListQuery();
  const {
    data: dataDashboard,
    isLoading: isLoadingDashboard,
    error: errorDashboard
  } = useFetchPatientDashboardQuery();
  const { globalState, isLoadingGlobalState } = useGlobalGetListQuery();
  useFetchPatientBedListQuery();

  const tableData = isLoading
    ? Array(30).fill({})
    : data
      ? Array.from(data.values())
      : [];

  const columns = React.useMemo(
    () =>
      isLoadingGlobalState || isLoading || isLoadingDashboard
        ? createPatientColumns(globalState).map((columns) => ({
            ...columns,
            cell: () => <Skeleton className='h-[35px] rounded-sm ' />
          }))
        : createPatientColumns(globalState),
    [isLoadingDashboard, isLoadingGlobalState, isLoading, data?.size, data]
  );

  if (error || errorDashboard) {
    return (
      <div className='flex justify-center items-center h-[100vh] gap-3 grid-cols-2'>
        {/* {error.message} */}
        <button onClick={() => refetch()}>재요청</button>
        <button onClick={() => clearTokensWithLogout()}>재 로그인</button>
      </div>
    );
  }

  return (
    <PatientPage
      columns={columns}
      data={tableData}
      dataDashboard={dataDashboard}
    />
  );
};
