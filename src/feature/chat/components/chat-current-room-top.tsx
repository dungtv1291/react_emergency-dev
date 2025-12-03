import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useGlobalAuthStore } from '@/global-state/store/use-global-auth-store';
import { openGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import React from 'react';
import { ROOM_TYPE } from '../const/const-chat-room';
import { EnableInviteMembersDialogById } from '../dialog/enable-invite-members-dialog-byId/enable-invite-members-dialog';
import { chatRoomSchema } from '../schema/chat-room-schema';
import { useChatRoomStore } from '../state/store/use-chat-room-store';
import { generateChatRoomTitle } from '../utils/chat-room-title-generator';
import { ChatBadge } from './chat-badge';
import { ChatMessageAction } from './chat-message-action';
import { CHAT_MEMBER_ICON } from '../const/const-chat-member';
interface ChatCurrentRoomTopProps {
  roomId: string;
}
export const ChatCurrentRoomTop = ({ roomId }: ChatCurrentRoomTopProps) => {
  const chatRoom = useChatRoomStore((state) => state.getRoomById(roomId));
  const userInfo = useGlobalAuthStore((state) => state.userInfo);
  const { success, data } = chatRoomSchema.safeParse(chatRoom);

  if (!success) {
    return null;
  }

  const isTransferRoom = data.roomType === ROOM_TYPE.TRANSFER;
  return (
    <div className='dark:bg-[#303134] inset-0 bg-background flex justify-between items-center'>
      <div className='flex justify-between items-start p-2 w-full'>
        <div className='flex justify-start items-center w-full'>
          <div className='mr-1'>
            <ChatBadge
              badgeLabel={data.badgeLabel ?? data.roomName.substring(0, 2)}
              className='w-[34px] h-[34px] mx-2 bg-[#5B5B5F] dark:text-gray-300 text-sm'
            />
          </div>
          <div className='flex flex-col gap-1'>
            <div className='flex items-center font-semibold text-sm dark:text-gray-300'>
              <p className='max-w-[290px] truncate'>
                {isTransferRoom
                  ? generateChatRoomTitle(data.roomName, data.members, userInfo)
                  : data.roomName}
              </p>
            </div>
            {/* 채팅 참여인원 표시 */}
            {data.members.length && (
              <div className='flex items-center gap-1 group hover:dark:text-gray-300'>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <div className='flex items-center gap-1 cursor-pointer relative'>
                      <div>
                        <img
                          src='/patient/images/ico_user-group.png'
                          alt='참여인원'
                          className='w-4'
                        />
                      </div>
                      <span className='text-xs text-[#a0a0a0] group-hover:dark:text-gray-300'>
                        {data.members.length}명
                      </span>
                    </div>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className='max-w-[260px] mt-2 bg-[#2A2A2C] rounded-md shadow-xl p-0 border border-[#777777]'>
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
                        {data.members.map((member, idx, members) => (
                          <React.Fragment key={member.mberId}>
                            <DropdownMenuItem className='p-2 flex justify-between hover:bg-[#4e4e4f] rounded'>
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
                        ))}
                      </div>
                    </ScrollArea>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            )}
          </div>
        </div>

        <div className='flex items-center flex-shrink-0 pr-2'>
          <ChatMessageAction
            chatRoom={data}
            className='w-5 right-0  [&_button]:bg-transparent bg-none [&_button]:hover:bg-transparent 
            relative opacity-100 dark:text-[#777777] hover:dark:text-gray-300 p-0'
          />
          <div
            className='cursor-pointer ml-2'
            onClick={() =>
              openGlobalDialog(EnableInviteMembersDialogById, {
                roomId: data.roomId,
                dialogContentProps: {
                  className:
                    'max-h-[700px] max-w-fit gap-0 pb-2 p-3 flex flex-col overflow-auto custom-scrollbar [&>button]:bg-[#CCCCCC] [&>button]:opacity-40 [&>button]:rounded-full [&>button]:w-5 [&>button]:h-5 [&>button]:text-black',
                }
              })
            }>
            <img
              src='/patient/images/ico_user.png'
              alt='사용자아이콘'
              className='w-5 cursor-pointer'
            />
          </div>
        </div>
      </div>
    </div>
  );
};
