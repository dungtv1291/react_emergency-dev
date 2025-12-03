import {
  Tooltip,
  TooltipContent,
  TooltipTrigger
} from '@/components/ui/tooltip';
import { PropsWithChildren } from 'react';
import { ChatMember } from '../schema/chat-member-schema';
import { parseRoomName } from '../utils/chat-tooltip-generator';

interface ChatTransferRoomTooltipProps extends PropsWithChildren {
  roomName: string;
  members?: ChatMember[];
  isExpanded: boolean
}

export const ChatTransferRoomTooltip = ({
  roomName,
  members = [],
  isExpanded,
  children,
}: ChatTransferRoomTooltipProps) => {
  const { dateTime, patientInfo } = parseRoomName(roomName);

  // 멤버들의 소속 정보 수집
  const memberInfos = members.map((member, index) => {
    const orgName = member.hospitalNm || member.prmdNm || '소속 정보 없음';
    return `${index + 1}) ${orgName}`;
  });

  return (
    <Tooltip delayDuration={500}>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent side='left' align='start' sideOffset={isExpanded ? 10 : 20}
        className=
        'w-max-content p-5 relative bg-black dark:text-gray-300 border border-[#777777] left-3 overflow-visible'>
        <span
          className='absolute top-5 -right-[17px] w-0 h-0 
                      border-l-[12px] border-r-[12px] border-b-[12px] 
                      border-l-transparent border-r-transparent border-b-[#0d0d0d] z-10 rotate-90'
        />
        {/* Inner Triangle Layer */}
        <span
          className='absolute top-5 right-[-19px] w-0 h-0 
                      border-l-[13px] border-r-[13px] border-b-[12px] 
                      border-l-transparent border-r-transparent border-b-[#777777] z-0 rotate-90'
        />
        <div className='space-y-1 text-sm'>
          {dateTime && (
            <div>
              <span className='font-medium'>의뢰일시 :</span> {dateTime}
            </div>
          )}
          <div>
            <span className='font-medium'>환자정보 :</span> {patientInfo}
          </div>

          {memberInfos.length > 0 && (
            <div className='pt-4 border-t space-y-2'>
              {memberInfos.map((info, index) => (
                <div key={index}>{info}</div>
              ))}
            </div>
          )}
        </div>
      </TooltipContent>
    </Tooltip>
  );
};
