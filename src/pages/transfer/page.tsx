// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  TransferIncomingSchema,
  TransferRequestSchema
} from '@/domain/transfer/schema/transfer-patient-fetch-schema';
import React from 'react';
import { incomingColumnDef } from './components/emergency-power/incoming-transfer-data-table/column-def';
import { IncomingDataTable } from './components/emergency-power/incoming-transfer-data-table/data-table';
import { requestColumnDef } from './components/emergency-power/request-transfer-data-table/column-def';
import { RequestDataTable } from './components/emergency-power/request-transfer-data-table/data-table';

// import { incomingColumnDef as incomingColumnDefNormal } from './components/normal-power/incoming-transfer-data-table/column-def';
// import { IncomingDataTable as IncomingDataTableNormal } from './components/normal-power/incoming-transfer-data-table/data-table';
// import { requestColumnDef as requestColumnDefNormal } from './components/normal-power/request-transfer-data-table/column-def';
// import { RequestDataTable as RequestDataTableNormal } from './components/normal-power/request-transfer-data-table/data-table';

// import {
  // INITIAL_TRANFER_PAGE_TAB_VALUES,
  // setTransferPageTabsActiveTab,
  // useTransferPageTabsStore
// } from './state/store/use-bedPage-tab-store';
// import { Button } from '@/components/ui/button';
// import { cn } from '@/lib/utils';

interface TransferPageProps<TData, KData> {
  requestDataEmergency: TData[];
  incomingDataEmergency: KData[];
  requestDataGeneral: TData[];
  incomingDataGeneral: KData[];
}
export const TransferPage = <
  TData extends TransferRequestSchema,
  KData extends TransferIncomingSchema
>({
  requestDataEmergency,
  incomingDataEmergency,
  requestDataGeneral,
  incomingDataGeneral
}: TransferPageProps<TData, KData>) => {
  const requestColumns = React.useMemo(() => requestColumnDef, []);
  const incomingColumns = React.useMemo(() => incomingColumnDef, []);

  console.log('requestDataEmergency', requestDataGeneral, incomingDataGeneral);

  // const requestColumnsNormal = React.useMemo(() => requestColumnDefNormal, []);
  // const incomingColumnsNormal = React.useMemo(
  //   () => incomingColumnDefNormal,
  //   []
  // );
  // const activeTab = useTransferPageTabsStore((state) => state.activeTab);

  return (
    // <Tabs
    //   defaultValue={activeTab}
    //   value={activeTab}
    //   onValueChange={setTransferPageTabsActiveTab}
    //   className='mt-14 [&_div]:mt-0'>
    //   <TabsList className='bg-transparent ml-1'>
    //     <TabsTrigger
    //       asChild
    //       tabIndex={-1}
    //       value={INITIAL_TRANFER_PAGE_TAB_VALUES.EMERGENCY}>
    //       <Button
    //         className={cn(
    //           activeTab === INITIAL_TRANFER_PAGE_TAB_VALUES.EMERGENCY
    //             ? 'bg-[linear-gradient(180deg,_#ffffff_0%,_#f0f0f0_100%)] dark:bg-[linear-gradient(180deg,_#333438_0%,_#222326_100%)] text-black dark:text-gray-300'
    //             : 'bg-white/30 dark:bg-[#333438]/30 text-black/70 dark:text-gray-300/60',

    //           'focus:outline-none focus:ring-0 ring-0' // <- 포커스 효과 제거
    //         )}>
    //         긴급전원
    //       </Button>
    //     </TabsTrigger>
    //     <TabsTrigger
    //       asChild
    //       value={INITIAL_TRANFER_PAGE_TAB_VALUES.REGULAR}
    //       tabIndex={-1}>
    //       <Button
    //         className={cn(
    //           activeTab === INITIAL_TRANFER_PAGE_TAB_VALUES.REGULAR
    //             ? 'bg-[linear-gradient(180deg,_#ffffff_0%,_#f0f0f0_100%)] dark:bg-[linear-gradient(180deg,_#333438_0%,_#222326_100%)] text-black dark:text-gray-300'
    //             : 'bg-white/30 dark:bg-[#333438]/30 text-black/70 dark:text-gray-300/60',
    //           'focus:outline-none focus:ring-0 ring-0' // <- 포커스 효과 제거
    //         )}>
    //         일반전원
    //       </Button>
    //     </TabsTrigger>
    //   </TabsList>
    //   <TabsContent
    //     className='focus-visible:ring-0' //focus시 테두리 x
    //     value={INITIAL_TRANFER_PAGE_TAB_VALUES.EMERGENCY}
    //     tabIndex={-1}>
        <div className='px-2 overflow-hidden mt-12'>
          <div className='grid grid-cols-2 dark:bg-[#222326] h-[calc(100dvh-4rem)] w-full rounded-lg'>
            <RequestDataTable data={requestDataEmergency} columns={requestColumns} />
            <IncomingDataTable data={incomingDataEmergency} columns={incomingColumns} />
          </div>
        </div>
    //   </TabsContent>

    //   <TabsContent
    //     className='focus-visible:ring-0' //focus시 테두리 x
    //     value={INITIAL_TRANFER_PAGE_TAB_VALUES.REGULAR}
    //     tabIndex={-1}>
    //     <div className='px-2 overflow-hidden'>
    //       <div className='grid grid-cols-2 dark:bg-[#222326] h-[calc(100dvh-7rem)] w-full rounded-lg'>
    //         <RequestDataTableNormal
    //           data={requestDataGeneral}
    //           columns={requestColumnsNormal}
    //         />
    //         <IncomingDataTableNormal
    //           data={incomingDataGeneral}
    //           columns={incomingColumnsNormal}
    //         />
    //       </div>
    //     </div>
    //   </TabsContent>
    // </Tabs>
  );
};
