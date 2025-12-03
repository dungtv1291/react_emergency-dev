import { GlobalHospitalListSchema } from '@/global-schema/global-comm-list/global-hospital-schema';
import { GlobalStateConfigType } from '@/global-state/types/global-comm';
import { TabItem } from '@/hooks/use-tabs';
import { ColumnDef } from '@tanstack/react-table';
import React from 'react';

import { DiseaseAvailableCoreSchema } from '@/global-schema/resource/disease-available-schema';
import { DiseaseSearchInput } from '../form-request-hospital-list-global-filter.tsx/disease-search-input';
import { HospitalSearchInput } from '../form-request-hospital-list-global-filter.tsx/hospital-search-input';
import { hospitalListColumnDef } from '../form-request-hospital-list/form-hospital-list-data-table/column-def';
import { FormHospitalList } from '../form-request-hospital-list/form-hospital-list-data-table/form-hospital-list-data-table';
import { treeNodeColumns } from '../form-request-hospital-list/form-tree-node-data-table/column-def';
import { FormTreeNodeDataTable } from '../form-request-hospital-list/form-tree-node-data-table/form-tree-node-data-table';
interface UseTransferTabsProps {
  data?: DiseaseAvailableCoreSchema[];
  globalState: GlobalStateConfigType;
  isLoading: boolean;
}
export const useTransferTabs = ({
  data,
  globalState,
  isLoading
}: UseTransferTabsProps) => {
  const [diseaseSearchTerm, setDiseaseSearchTerm] = React.useState('');
  const [hospitalSearchTerm, setHospitalSearchTerm] = React.useState('');
  const hospitalList = globalState.get('hospital')?.data;
  const columns = React.useMemo(
    () => treeNodeColumns,
    []
  ) as ColumnDef<DiseaseAvailableCoreSchema>[];
  const hospitalListColumns = React.useMemo(
    () => hospitalListColumnDef,
    []
  ) as ColumnDef<GlobalHospitalListSchema>[];
  const handleDiseaseSearch = React.useCallback((value: string) => {
    setDiseaseSearchTerm(value);
  }, []);

  const handleHospitalSearch = React.useCallback((value: string) => {
    setHospitalSearchTerm(value);
  }, []);
  const tabItems: TabItem[] = [
    {
      id: 'hospital-list',
      label: '병원명으로 찾기',
      content: (
        <FormHospitalList
          globalFilter={hospitalSearchTerm}
          columns={hospitalListColumns}
          data={hospitalList?.emergencyHospitalList ?? []}
          onGlobalFilterChange={handleHospitalSearch}
        />
      ),
      searchInput: (
        <HospitalSearchInput
          value={hospitalSearchTerm}
          onChange={handleHospitalSearch}
        />
      )
    },
    {
      id: 'tree-view',
      label: '질환명으로 찾기',
      content: (
        <FormTreeNodeDataTable
          isLoading={isLoading}
          data={data ?? []}
          columns={columns}
          globalFilter={diseaseSearchTerm}
          onGlobalFilterChange={handleDiseaseSearch}
        />
      ),
      searchInput: (
        <DiseaseSearchInput
          value={diseaseSearchTerm}
          onChange={handleDiseaseSearch}
        />
      )
    }
  ];

  return tabItems;
};
