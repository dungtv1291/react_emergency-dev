import { Skeleton } from '@/components/ui/skeleton';
import { useFetchResourceAvailableQuery } from '@/domain/resource/state/query/use-fetch-resource-available-query';
import {
  diseaseAvailableCoreSchema,
  DiseaseAvailableCoreSchema
} from '@/global-schema/resource/disease-available-schema';
import { GlobalStateConfigType } from '@/global-state/types/global-comm';
import { useTabs } from '@/hooks/use-tabs';
import { cn } from '@/lib/utils';

import { PatientSearchDataTable } from '@/pages/transfer/components/patient-search-data-table.tsx/patient-search-data-table';
import { useTransferTabs } from './config/tabs-config';
import { FormTransferRequestHospitalCategoryPanel } from './form-request-hospital-list/form-transfer-request-hospital-category-panel';
import { FormSelectedHospitalList } from './form-selected-hospital-list.tsx/form-selected-hospital-list';

interface FormRequestHospitalTabsProps {
  globalState: GlobalStateConfigType;
  setIsOpen: (isOpen: boolean) => void;
  isOpen: boolean;
  isLoadingGlobalState: boolean;
  transferType: 'EMERGENCY' | 'GENERAL';
  typeForm: 'create' | 'edit';
}

export const FormRequestHospitalTabs = ({
  globalState,
  setIsOpen,
  isOpen,
  isLoadingGlobalState,
  transferType,
  typeForm
}: FormRequestHospitalTabsProps) => {
  const {
    data: resourceAvailableData,
    isLoading: isLoadingResourceAvailable
  } = // 같은 라인에서 schema stripe를 해주면 마지막 중증||경증 데이터 클릭시 tree구조가 전부 다 닫힌다. 따라서 select
    useFetchResourceAvailableQuery<DiseaseAvailableCoreSchema[]>({
      select: (data) =>
        data.map((item) => diseaseAvailableCoreSchema.strip().parse(item))
    });

  const tabItems = useTransferTabs({
    data: resourceAvailableData,
    isLoading: isLoadingResourceAvailable,
    globalState
  });
  const { tabs, activeTabId, activeTab, handleTabChange } = useTabs({
    tabs: tabItems,
    defaultTabId: 'hospital-list'
  });
  if (isLoadingGlobalState) return <Skeleton className='w-full h-full' />;
  return (
    <div
      className='flex flex-col gap-2 pr-3 -mr-3 h-[680px]
      relative before:absolute before:top-11 before:bottom-0 before:right-0 before:w-[1px] before:bg-[#706f6f] mb-4 
    '>
      {!(transferType === 'GENERAL' && typeForm === 'create') &&
        <>
          <h4 className='dark:text-gray-300 text-sm pb-4'>전원 요청 병원</h4>
          <div className='flex dark:bg-[#3C3C40] dark:border dark:border-[#4D4D4D] p-1 rounded-sm'>
            {tabs.map((tab) => (
              <button
                type='button'
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={cn(
                  'px-2 text-sm font-medium',
                  activeTabId === tab.id
                    ? 'text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                )}>
                {tab.label}
              </button>
            ))}
            <div className='ml-auto'>{activeTab.searchInput}</div>
          </div>
          <div className={'mt-1'}>{activeTab.content}</div>

          <FormSelectedHospitalList />
          <FormTransferRequestHospitalCategoryPanel globalState={globalState} />
        </>
      }
      {(isOpen || (transferType === 'GENERAL')) && <PatientSearchDataTable setIsOpen={setIsOpen} showX={!(transferType === 'GENERAL')} className={cn(transferType === 'GENERAL' && typeForm === 'edit' && 'h-[485px] overflow-hidden')} />}
    </div>
  );
};
