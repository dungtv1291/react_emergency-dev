import { DataTableSkeleton } from '@/components/@global/global-data-table-skeleton';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ResponseHospitalOperationHoursSchema } from '@/domain/hospital/schema/hospital-operation-hours';
import { ResourceCoreDiseaseSchema } from '@/global-schema/resource/disease-core-schema';
import { ResourceCoreSymptomSchema } from '@/global-schema/resource/symptom-core-schema';
import { DataResourceTable } from './components/data-table/data-resource-table';
import { DataResourceTableToolBar } from './components/data-table/data-toolbar';
import { useResourceDataTable } from './hooks/use-resource-data-table';
// import { useResourceSymptomDataTable } from './hooks/use-resource-symptom-data-table';

// 자원(증상)
// import { DataResourceTableToolBarSymptoms } from './components/symptoms/data-toolbar';
// import { DataResourceTableSymptoms } from './components/symptoms/data-resource-table';

// import {
//   INITIAL_RESOURCE_PAGE_TAB_VALUES,
//   setResourcePageTabsActiveTab,
//   useResourcePageTabsStore
// } from './state/store/use-resourcePage-tab-store';
// import { Button } from '@/components/ui/button';
// import { cn } from '@/lib/utils';

interface ResourcePageProps {
  tableData: ResourceCoreDiseaseSchema[];
  symptomData: ResourceCoreSymptomSchema[];
  hospitalDataError: Error | null;
  hospitalOperationData: ResponseHospitalOperationHoursSchema;
  isHospitailDataLoading: boolean;
  isTableLoading: boolean;
  isSymptomLoading: boolean;
}

export function ResourcePage({
  tableData,
  symptomData,
  hospitalDataError,
  hospitalOperationData,
  isHospitailDataLoading,
  isTableLoading,
  isSymptomLoading
}: ResourcePageProps) {
  // const activeTab = useResourcePageTabsStore((state) => state.activeTab);

  const { rows, table } = useResourceDataTable<ResourceCoreDiseaseSchema>({
    data: tableData
  });

  // const { rows: symptomRows, table: symptomTable } = useResourceSymptomDataTable<ResourceCoreSymptomSchema>({
  //   data: symptomData
  // });
console.log(symptomData,isSymptomLoading);

  return (
    // <Tabs
    //   defaultValue={activeTab}
    //   value={activeTab}
    //   onValueChange={setResourcePageTabsActiveTab}
    //   className='mt-14 [&_div]:mt-0'>
    //   <TabsList className='bg-transparent ml-1'>
    //     <TabsTrigger
    //       asChild
    //       tabIndex={-1}
    //       value={INITIAL_RESOURCE_PAGE_TAB_VALUES.DISEASE}>
    //       <Button
    //         className={cn(
    //           activeTab === INITIAL_RESOURCE_PAGE_TAB_VALUES.DISEASE
    //             ? 'bg-[linear-gradient(180deg,_#ffffff_0%,_#f0f0f0_100%)] dark:bg-[linear-gradient(180deg,_#333438_0%,_#222326_100%)] text-black dark:text-gray-300'
    //             : 'bg-white/30 dark:bg-[#333438]/30 text-black/70 dark:text-gray-300/60',

    //           'focus:outline-none focus:ring-0 ring-0' // <- 포커스 효과 제거
    //         )}>
    //         자원(질환)
    //       </Button>
    //     </TabsTrigger>
    //     <TabsTrigger
    //       asChild
    //       value={INITIAL_RESOURCE_PAGE_TAB_VALUES.SYMPTOM}
    //       tabIndex={-1}>
    //       <Button
    //         className={cn(
    //           activeTab === INITIAL_RESOURCE_PAGE_TAB_VALUES.SYMPTOM
    //             ? 'bg-[linear-gradient(180deg,_#ffffff_0%,_#f0f0f0_100%)] dark:bg-[linear-gradient(180deg,_#333438_0%,_#222326_100%)] text-black dark:text-gray-300'
    //             : 'bg-white/30 dark:bg-[#333438]/30 text-black/70 dark:text-gray-300/60',
    //           'focus:outline-none focus:ring-0 ring-0' // <- 포커스 효과 제거
    //         )}>
    //         자원(증상)
    //       </Button>
    //     </TabsTrigger>
    //   </TabsList>
    //   <TabsContent
    //     className='focus-visible:ring-0' //focus시 테두리 x
    //     value={INITIAL_RESOURCE_PAGE_TAB_VALUES.DISEASE}
    //     tabIndex={-1}>


        <>
        {isTableLoading ? (
          <div className='px-10 h-[calc(100vh-4rem)] space-y-4 shadow-lg mt-20'>
            <DataTableSkeleton columnCount={5} />
          </div>
        ) : (
          <div className='px-2 overflow-hidden'>
            <div className='px-3 py-1 h-[calc(100vh-4rem)] shadow-lg mt-14 dark:bg-[#222326] rounded-md custom-scrollbar'>
              <DataResourceTableToolBar
                table={table}
                error={hospitalDataError}
                hospitalOperationData={hospitalOperationData}
                isLoading={isHospitailDataLoading}
              />
              <DataResourceTable table={table} rows={rows} />
            </div>
          </div>
        )}

        </>


    //   </TabsContent>

    //   <TabsContent
    //     className='focus-visible:ring-0' //focus시 테두리 x
    //     value={INITIAL_RESOURCE_PAGE_TAB_VALUES.SYMPTOM}
    //     tabIndex={-1}>
    //     {isSymptomLoading ? (
    //       <div className='px-10 h-[calc(100vh-4rem)] space-y-4 shadow-lg mt-20'>
    //         <DataTableSkeleton columnCount={5} />
    //       </div>
    //     ) : (
    //       <div className='px-2 overflow-hidden'>
    //         <div className='px-3 py-1 h-[calc(100vh-4rem)] shadow-lg mt-14 dark:bg-[#222326] rounded-md custom-scrollbar'>
    //           <DataResourceTableToolBarSymptoms
    //             table={symptomTable}
    //             error={hospitalDataError}
    //             hospitalOperationData={hospitalOperationData}
    //             isLoading={isHospitailDataLoading}
    //           />
    //           <DataResourceTableSymptoms table={symptomTable} rows={symptomRows} />
    //         </div>
    //       </div>
    //     )}
    //   </TabsContent>
    // </Tabs>
  );
}
