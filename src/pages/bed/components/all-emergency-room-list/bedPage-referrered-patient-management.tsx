import { Skeleton } from '@/components/ui/skeleton';

import { ResponsePatientVOSchema } from '@/domain/patient/schema/patientVO-schema';

import { useGlobalGetListQuery } from '@/global-state/query/use-global-get-list-query';
import React from 'react';
import { createReferredPatientColumns } from './data-table/column-defs';
import ReferredPatientDataTable from './data-table/data-table';
import { useFilterPatientManagementData } from '../../hooks/use-filter-patient-management-data';

interface BedPatientManagementProps {
  referredPatientList: ResponsePatientVOSchema;
}

export const BedPageReferredPatientManagement = ({
  referredPatientList
}: BedPatientManagementProps) => {
  const { globalState, isLoadingGlobalState } = useGlobalGetListQuery();
  const { filterPatientManagementData } = useFilterPatientManagementData();
    // Filter data based on access permissions
    const filterData = React.useMemo(() => {
      return filterPatientManagementData(referredPatientList);
    }, [referredPatientList, globalState]);
    
  const columns = React.useMemo(
    () =>
      isLoadingGlobalState
        ? createReferredPatientColumns(globalState).map((columns) => ({
          ...columns,
          cell: () => <Skeleton className='h-[35px] rounded-sm' />
        }))
        : createReferredPatientColumns(globalState),
    [isLoadingGlobalState, globalState]
  );

  return (
    <div
      className='
      h-full
      overflow-y-hidden
      flex
      flex-col
      gap-2
      '>
      {/* 첫 번째 테이블 - 병상예약환자 */}
      <div className='flex-1 h-1/2'>
        <h4 className=' dark:text-gray-300'>병상 예약 환자</h4>
        <ReferredPatientDataTable
          data={filterData}
          columns={columns}
          useFilters={true}
          tableHeight='h-[calc(100%-36px)] [&_button]:p-0'
        />
      </div>
      <div className='flex-1 h-1/2'>
        <h4 className='dark:text-gray-300'>병상 예약 전체 환자</h4>
        <ReferredPatientDataTable
          data={filterData}
          columns={columns}
          useFilters={false}
          tableHeight='h-[calc(100%-36px)] [&_button]:p-0'
        />
      </div>
    </div>
  );
};
