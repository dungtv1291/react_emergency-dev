// import {
//   INITIAL_ADMIN_PATIENT_PAGE_TAB_VALUES,
//   setTransferPageTabsActiveTab,
//   useTransferPageTabsStore
// } from './state/store/use-adminPatient-tab-store';

// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
// import { Button } from '@/components/ui/button';
// import { cn } from '@/lib/utils';
import AdminPatientTransferPage from './patient/page';
// import AdminPatientBedPage from './custom-seat/page';

export const AdminPatientPage = () => {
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
    //       value={INITIAL_ADMIN_PATIENT_PAGE_TAB_VALUES.BED}>
    //       <Button
    //         className={cn(
    //           activeTab === INITIAL_ADMIN_PATIENT_PAGE_TAB_VALUES.BED
    //             ? 'bg-[linear-gradient(180deg,_#ffffff_0%,_#f0f0f0_100%)] dark:bg-[linear-gradient(180deg,_#333438_0%,_#222326_100%)] text-black dark:text-gray-300'
    //             : 'bg-white/30 dark:bg-[#333438]/30 text-black/70 dark:text-gray-300/60',
    //           'focus:outline-none focus:ring-0 ring-0' // <- 포커스 효과 제거
    //         )}>
    //         병상 관리
    //       </Button>
    //     </TabsTrigger>

    //     <TabsTrigger
    //       asChild
    //       value={INITIAL_ADMIN_PATIENT_PAGE_TAB_VALUES.TRANSFER}
    //       tabIndex={-1}>
    //       <Button
    //         className={cn(
    //           activeTab === INITIAL_ADMIN_PATIENT_PAGE_TAB_VALUES.TRANSFER
    //             ? 'bg-[linear-gradient(180deg,_#ffffff_0%,_#f0f0f0_100%)] dark:bg-[linear-gradient(180deg,_#333438_0%,_#222326_100%)] text-black dark:text-gray-300'
    //             : 'bg-white/30 dark:bg-[#333438]/30 text-black/70 dark:text-gray-300/60',
    //           'focus:outline-none focus:ring-0 ring-0' // <- 포커스 효과 제거
    //         )}>
    //         이송환자관리
    //       </Button>
    //     </TabsTrigger>
    //   </TabsList>
    //   <TabsContent
    //     className='focus-visible:ring-0' //focus시 테두리 x
    //     value={INITIAL_ADMIN_PATIENT_PAGE_TAB_VALUES.BED}
    //     tabIndex={-1}>
    //     <AdminPatientBedPage />
    //   </TabsContent>
    //   <TabsContent
    //     className='focus-visible:ring-0' //focus시 테두리 x
    //     value={INITIAL_ADMIN_PATIENT_PAGE_TAB_VALUES.TRANSFER}
    //     tabIndex={-1}>
        <AdminPatientTransferPage />
    //   {/* </TabsContent>
    // </Tabs> */}
  );
};
