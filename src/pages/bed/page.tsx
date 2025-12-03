import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

import { Button } from '@/components/ui/button';

import { ReturnResponseBedZoneShema } from '@/domain/bed/schema/bedZone-schema';
import { ResponsePatientVOSchema } from '@/domain/patient/schema/patientVO-schema';
import { AllEmergencyRoomList } from './components/all-emergency-room-list/all-emergency-room-list';
import { AssignedRoomList } from './components/assigned-room-list/assigned-room-list';

import { ResponseBedListPatientSchema } from '@/domain/bed/schema/bedList-schema';
import { cn } from '@/lib/utils';
import {
  INITIAL_BED_PAGE_TAB_VALUES,
  setBedPageTabsActiveTab,
  useBedPageTabsStore
} from './state/store/use-bedPage-tab-store';

interface BedPageProps {
  bedList: ResponseBedListPatientSchema;
  referredPatients: ResponsePatientVOSchema;
  bedZoneList: ReturnResponseBedZoneShema;
}

/**
 * @explain 병상현황 페이지
 * @returns
 */
/**
 * @warning  bedPage에서 앞단에서 그냥 환자 추가했을 때 -1값으로 보내야 함
 * @returns
 */

export const BedPage = ({
  bedList,
  referredPatients,
  bedZoneList
}: BedPageProps) => {
  const activeTab = useBedPageTabsStore((state) => state.activeTab);

  return (
    <div className='mt-14 [&_div]:mt-0'>
      <Tabs
        defaultValue={activeTab}
        value={activeTab}
        onValueChange={setBedPageTabsActiveTab}>
        <TabsList className='bg-transparent ml-1'>
          <TabsTrigger
            asChild
            tabIndex={-1}
            value={INITIAL_BED_PAGE_TAB_VALUES.ALL}>
            <Button
              className={cn(
                activeTab === INITIAL_BED_PAGE_TAB_VALUES.ALL
                  ? 'bg-[linear-gradient(180deg,_#ffffff_0%,_#f0f0f0_100%)] dark:bg-[linear-gradient(180deg,_#333438_0%,_#222326_100%)] text-black dark:text-gray-300'
                  : 'bg-white/30 dark:bg-[#333438]/30 text-black/70 dark:text-gray-300/60',

                'focus:outline-none focus:ring-0 ring-0' // <- 포커스 효과 제거
              )}>
              응급실 전체
            </Button>
          </TabsTrigger>
          <TabsTrigger
            asChild
            value={INITIAL_BED_PAGE_TAB_VALUES.ASSIGNED}
            tabIndex={-1}>
            <Button
              className={cn(
                activeTab === INITIAL_BED_PAGE_TAB_VALUES.ASSIGNED
                  ? 'bg-[linear-gradient(180deg,_#ffffff_0%,_#f0f0f0_100%)] dark:bg-[linear-gradient(180deg,_#333438_0%,_#222326_100%)] text-black dark:text-gray-300'
                  : 'bg-white/30 dark:bg-[#333438]/30 text-black/70 dark:text-gray-300/60',
                'focus:outline-none focus:ring-0 ring-0' // <- 포커스 효과 제거
              )}>
              내 담당구역
            </Button>
          </TabsTrigger>
        </TabsList>
        {/* 응급실 전체 구역 */}
        <TabsContent
          className='focus-visible:ring-0' //focus시 테두리 x
          value={INITIAL_BED_PAGE_TAB_VALUES.ALL}
          tabIndex={-1}>
          <AllEmergencyRoomList
            bedZoneList={bedZoneList}
            bedList={bedList}
            referredPatients={referredPatients}
          />
        </TabsContent>

        {/* 내 담당 구역 */}
        <TabsContent
          className='focus-visible:ring-0' //focus시 테두리 x
          value={INITIAL_BED_PAGE_TAB_VALUES.ASSIGNED}
          tabIndex={-1}>
          <AssignedRoomList
            bedList={bedList}
            bedZoneList={bedZoneList}
            referredPatients={referredPatients}
          />
        </TabsContent>
        {/* <BedTabList list={data?.data?.bedZoneList} />

				<BedTabContent data={data?.data} /> */}
      </Tabs>
    </div>
  );
};
