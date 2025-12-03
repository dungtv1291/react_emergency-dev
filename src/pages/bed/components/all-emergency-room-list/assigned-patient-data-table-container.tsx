import {
  BedListPatientSchema,
  bedPageNonNullIdPatientVOArraySchema,
  BedPageNonNullIdPatientVOSchema
} from '@/domain/bed/schema/bedList-schema';
import React from 'react';
import { createAssignedPatientColumns } from './data-table/data-assigned-patient-table/column-def';
import { AssignedPatientDataTable } from './data-table/data-assigned-patient-table/data-table';
import { ColumnDef } from '@tanstack/react-table';
import { useGlobalGetListQuery } from '@/global-state/query/use-global-get-list-query';
import { useFilterPatientData } from '../../hooks/use-filter-patient-data';
import { useFetchMemberQuery } from '@/pages/auth/state/query/use-fetch-member-query';
interface BedPageAssignedRoomDataTableProps {
  data: BedListPatientSchema[];
}

export const AssignedPatientDataTableContainer = ({
  data,
}: BedPageAssignedRoomDataTableProps) => {
  const { data: memberInfo } = useFetchMemberQuery();
  const { globalState } = useGlobalGetListQuery();
  const validatedData = bedPageNonNullIdPatientVOArraySchema.parse(data);
  const { filterPatientData } = useFilterPatientData();
  // Filter data based on access permissions
  const filterData = React.useMemo(() => {
    return filterPatientData(validatedData);
  }, [validatedData, globalState]);

  const columns = React.useMemo(() => createAssignedPatientColumns(globalState.get('attachment')?.data ?? [], memberInfo ?? null) as ColumnDef<BedPageNonNullIdPatientVOSchema>[], [data, globalState, memberInfo]);

  return <AssignedPatientDataTable data={filterData} columns={columns} />;
};
