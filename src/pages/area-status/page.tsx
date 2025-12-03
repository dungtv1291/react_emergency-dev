import { V2EmergencySchema } from '@/domain/area-status/schema/v2-emergency.ts';
import { V2EmergencyTransferSchema } from '@/domain/area-status/schema/v2-emergency-transfer.ts';
import { ResponseV2EmergencyHospitalUnionSchema } from '@/domain/area-status/schema/v2-emergency-hospital.ts';
import React, { useMemo, useState } from 'react';
import { CrowdingInEmergencyRoomDataTable } from './components/crowding-in-emergency-room/data-table';
import { crowdingInEmergencyRoomColumnDef } from './components/crowding-in-emergency-room/column-defs';
import { PowerRequestStatusDataTable } from './components/power-request-status/data-table';
import { powerRequestStatusColumnDef } from './components/power-request-status/column-defs';
import { AllReferralDetailsDataTable } from './components/all-referral-details/data-table';
import { allReferralDetailsColumnDef } from './components/all-referral-details/column-defs';
import { MapAreaStatus } from './components/map-area-status';
import {
  useCrowdingTableExpandStore,
  setCrowdingTableExpand
} from './state/store/use-crowding-table-expand-store';
import { cn } from '@/lib/utils.ts';
import { useGlobalGetListQuery } from '@/global-state/query/use-global-get-list-query';
import { ColumnDef } from '@tanstack/react-table';
import { setEmergencyTableExpand, useEmergencyTableExpandStore } from './state/store/use-emergency-table-expand-store.ts';

interface AreaStatusPageProps {
  dataV2Emergency: V2EmergencySchema[]
  dataV2EmergencyTransfer: V2EmergencyTransferSchema[];
  dataV2EmergencyHospital: ResponseV2EmergencyHospitalUnionSchema;
}
export const AreaStatusPage = ({
  dataV2Emergency,
  dataV2EmergencyTransfer,
  dataV2EmergencyHospital
}: AreaStatusPageProps) => {
  const { globalState } = useGlobalGetListQuery();

  const isExpanded = useCrowdingTableExpandStore((state) => state.isExpanded);
  const isEmergencyExpanded = useEmergencyTableExpandStore((state) => state.isExpanded);

  const [isMapExpanded, setIsMapExpanded] = useState(false);

  const responseTransferStatus = useMemo(() => globalState.get('responseTransferStatus')?.data || [], [globalState]);
  const requestTransferStatus = useMemo(() => globalState.get('requestTransferStatus')?.data || [], [globalState]);

  const crowdingInEmergencyRoomColumns = React.useMemo(
    () => crowdingInEmergencyRoomColumnDef(),
    []
  );
  const powerRequestStatusColumns = React.useMemo(
    () => powerRequestStatusColumnDef(responseTransferStatus, requestTransferStatus) as ColumnDef<V2EmergencyTransferSchema>[],
    [responseTransferStatus, requestTransferStatus]
  );
  const allReferralDetailsColumns = React.useMemo(
    () => allReferralDetailsColumnDef(),
    []
  );
  return (
    <div className='p-3 overflow-hidden'>
      <div className='flex flex-col gap-3 dark:bg-[#222326] h-[calc(100dvh-4rem)] w-full mt-10 rounded-lg p-3 relative'>
        <div className={cn(
          'transition-[height] duration-300 ease-in-out overflow-hidden',
          isExpanded ? 'h-[116px]' : 'h-[24px]'
        )}>
          <div className='flex items-center space-x-2'>
            <span className='text-[13px] font-semibold'>
              본원 응급실 혼잡도
            </span>
            <button
              onClick={() => setCrowdingTableExpand(!isExpanded)}
              className='flex items-center gap-1 text-xs text-[#8B8B8B]'>
              {isExpanded ? (
                <img
                  src='/patient/images/ico_square-caret-down.png'
                  alt='arrow-down'
                />
              ) : (
                <img
                  src='/patient/images/ico_square-caret-up.png'
                  alt='arrow-up'
                />
              )}
              {isExpanded ? '접기' : '열기'}
            </button>
          </div>
          <CrowdingInEmergencyRoomDataTable
            data={dataV2Emergency}
            columns={crowdingInEmergencyRoomColumns}
          />
        </div>
        <div className='flex-1 flex flex-col min-h-0'>
          <div className='flex gap-3 h-full'>
            <div className={cn('w-1/2 h-full', isMapExpanded && 'absolute top-0 left-0 w-full h-full z-10 bg-[#222326]')}>
              <MapAreaStatus isExpanded={isMapExpanded} isEmergencyExpanded={isEmergencyExpanded} isCrowdingExpanded={isExpanded} setIsExpanded={setIsMapExpanded} />
            </div>
            <div className='w-1/2 h-full'>
              <AllReferralDetailsDataTable
                data={dataV2EmergencyHospital}
                columns={allReferralDetailsColumns}
              />
            </div>
          </div>
        </div>
        <div className={cn(
          'transition-[height] duration-300 ease-in-out overflow-hidden',
          isEmergencyExpanded ? 'h-[300px]' : 'h-[23px]'
        )}>
          <div className='flex items-center space-x-2 mb-1'>
            <span className='text-[13px] font-semibold'>
              전원요청현황
            </span>
            <button
              onClick={() => setEmergencyTableExpand(!isEmergencyExpanded)}
              className='flex items-center gap-1 text-xs text-[#8B8B8B]'>
              {isEmergencyExpanded ? (
                <img
                  src='/patient/images/ico_square-caret-down.png'
                  alt='arrow-down'
                />
              ) : (
                <img
                  src='/patient/images/ico_square-caret-up.png'
                  alt='arrow-up'
                />
              )}
              {isEmergencyExpanded ? '접기' : '열기'}
            </button>
          </div>
          <PowerRequestStatusDataTable
              data={dataV2EmergencyTransfer}
              columns={powerRequestStatusColumns}
            />
        </div>
        
      </div>
    </div>
  );
};
