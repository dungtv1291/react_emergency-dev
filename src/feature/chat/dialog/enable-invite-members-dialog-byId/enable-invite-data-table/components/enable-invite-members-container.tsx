import {
  DialogDescription,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { ScrollArea } from '@/components/ui/scroll-area';
import { CHAT_MEMBER_ICON } from '@/feature/chat/const/const-chat-member';
import { ChatRoom } from '@/feature/chat/schema/chat-room-schema';
import React, { PropsWithChildren } from 'react';

interface EnableInviteMembersContainerProps extends PropsWithChildren {
  currentChatRoomInfo: ChatRoom;
}
export const EnableInviteMembersContainer = ({
  currentChatRoomInfo,
  children
}: EnableInviteMembersContainerProps) => {
  return (
    <div className='flex flex-col gap-4'>
      <DialogHeader>
        <DialogTitle className='flex flex-col gap-1 mt-3'>
          <h3 className='text-sm ml-1 pb-1 dark:text-gray-300'>방제목</h3>
          <div
            className='flex items-center gap-4 dark:bg-[#252526] 
          shadow-[inset_0px_2px_3px_rgba(0,0,0,0.16),_0px_0px_2px_rgba(255,255,255,0.08)] w-full rounded-md p-1.5 py-2'>
            <span className='text-[#888888] text-xs'>
              {currentChatRoomInfo.roomName}
            </span>
            <div className='flex items-center gap-1 ml-auto mr-1'>
              <img
                src='/patient/images/ico_user-group.png'
                alt='참여인원'
                className='w-4'
              />
              <span className='text-xs text-[#a0a0a0]'>
                {currentChatRoomInfo.members.length} 명
              </span>
            </div>
          </div>
        </DialogTitle>
        <DialogDescription className='flex items-center gap-2 ml-1'>
          <span className='font-bold text-xs relative after:content-[""] after:absolute after:top-[2px] after:right-0 after:h-3 after:w-px after:bg-[#777777] pr-2'>
            참여인원
          </span>
          {currentChatRoomInfo.members.length < 5 && (
            <div className='flex flex-wrap gap-2 text-[#aeadad]'>
              {currentChatRoomInfo.members.map((member) => (
                <div key={member.mberId}>
                  <span className='text-xs block'>{member.mberNm}</span>
                </div>
              ))}
            </div>
          )}
          {currentChatRoomInfo.members.length >= 5 && (
            <div className='flex flex-wrap gap-2 text-[#aeadad] cursor-pointer'>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <div className='flex items-center gap-1'>
                    <div>
                      <img
                        src='/patient/images/ico_user-group.png'
                        alt='참여인원'
                        className='w-4'
                      />
                    </div>
                    <span className='text-xs'>
                      {currentChatRoomInfo.members.length}명
                    </span>
                  </div>
                </DropdownMenuTrigger>
                <DropdownMenuContent className='w-[230px] mt-2 bg-[#2A2A2C] rounded-md shadow-xl p-0 border border-[#777777]'>
                  <>
                    {/* Border Layer */}
                    <span
                      className='absolute -top-[3px] left-1/2 -translate-x-1/2 w-0 h-0 
                      border-l-[13px] border-r-[13px] border-b-[12px] 
                      border-l-transparent border-r-transparent border-b-[#777777] z-0'
                    />

                    {/* Inner Triangle Layer */}
                    <span
                      className='absolute -top-[2px] left-1/2 -translate-x-1/2 w-0 h-0 
                      border-l-[12px] border-r-[12px] border-b-[12px] 
                      border-l-transparent border-r-transparent border-b-[#2A2A2C] z-10'
                    />
                  </>
                  <ScrollArea className='max-h-48 overflow-auto custom-scrollbar-member-list'>
                    <div className='p-2'>
                      {currentChatRoomInfo.members.map(
                        (member, idx, members) => (
                          <React.Fragment key={member.mberId}>
                            <DropdownMenuItem
                              className='p-1 hover:bg-[#4e4e4f] rounded'
                              key={member.mberId}>
                              <div className='flex flex-col'>
                                <div className='flex items-center'>
                                  <img
                                    src={
                                      CHAT_MEMBER_ICON[
                                        member.roleNm as keyof typeof CHAT_MEMBER_ICON
                                      ] || CHAT_MEMBER_ICON.OTHER
                                    }
                                    className='!w-4 dark:text-[#969696] mr-2'
                                  />
                                  <span className='text-[14px]'>
                                    {member.mberNm}
                                  </span>
                                </div>
                                <span className='text-[12px] text-gray-400 mt-1'>
                                  {member.hospitalNm} / {member.departmentNm}
                                </span>
                              </div>
                            </DropdownMenuItem>
                            {idx !== members.length - 1 && (
                              <DropdownMenuSeparator className='bg-[#343434]' />
                            )}
                          </React.Fragment>
                        )
                      )}
                    </div>
                  </ScrollArea>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          )}
        </DialogDescription>
      </DialogHeader>
      {children}
    </div>
  );
};
