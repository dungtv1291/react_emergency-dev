// import { ScrollArea } from '@/components/ui/scroll-area';
import { SidebarGroupLabel, SidebarSeparator } from '@/components/ui/sidebar';
import { useGlobalAuthStore } from '@/global-state/store/use-global-auth-store';
import { cn } from '@/lib/utils';
import React from 'react';
import { ChatRoom } from '../schema/chat-room-schema';
import {
  chatRoomStoreMethods,
  useChatRoomStore
} from '../state/store/use-chat-room-store';
import { useChatSidebarStore } from '../state/store/use-chat-sidebar-store';
import { sortRoomsByLatestMessage } from '../utils/sort';
import { ChatMessageAction } from './chat-message-action';
import { AddNewChatButton } from './add-new-chat-button';
import { ChatRoomList } from './chat-room-list';
import { EmptyChatRoom } from './empty-chat-room';
import { ScrollArea } from '@/components/ui/scroll-area';

interface ChatSidebarRoomListProps {
  title: string;
  rooms: Record<string, ChatRoom>;
  isExpanded: boolean;
  isAddChatButton?: boolean;
}

export const ChatSidebarRoomList: React.FC<ChatSidebarRoomListProps> = ({
  title,
  rooms,
  isExpanded,
  isAddChatButton = false
}) => {
  const userInfo = useGlobalAuthStore((state) => state.userInfo);
  const currentRoomId = useChatRoomStore((state) => state.currentRoomId);
  // 사이드바 닫기
  const { close: closeSidebar, isOpen } = useChatSidebarStore();
  // 최신 메시지 순으로 정렬된 방 목록
  const roomList = sortRoomsByLatestMessage(Object.values(rooms));
  // 채팅방 선택 핸들러
  const handleSelectRoom = (roomId: string) => {
    chatRoomStoreMethods.setCurrentRoomId(roomId);
    if (isOpen) {
      closeSidebar();
    }
  };

  // 방 목록이 비어있을 때
  if (roomList.length === 0) {
    return (
      <React.Fragment>
        <SidebarGroupLabel
          className={cn(
            'text-lg rounded-none my-2 ml-3',
            !isExpanded &&
              'mb-0 whitespace-nowrap ml-0 pl-[2px] group-data-[collapsible=icon]:text-xl group-data-[collapsible=icon]:opacity-100 group-data-[collapsible=icon]:mt-0'
          )}>
          {title}
        </SidebarGroupLabel>
        {/* chat add room */}
        {isAddChatButton && <AddNewChatButton isExpanded={isExpanded} />}
        <SidebarSeparator
          className={cn(
            isExpanded ? 'bg-[#3b3b3b] ' : 'bg-[#3b3b3b] ml-0 pl-0'
          )}
        />
        {isExpanded ? <EmptyChatRoom /> : null}
      </React.Fragment>
    );
  }

  // 정상 방 목록 표시
  return (
    <div className='h-full flex flex-col'>
      <SidebarGroupLabel
        className={cn(
          'text-lg rounded-none my-2 ml-3',
          !isExpanded &&
            'mb-0 whitespace-nowrap ml-0 pl-1.5 group-data-[collapsible=icon]:text-xl group-data-[collapsible=icon]:opacity-100 group-data-[collapsible=icon]:mt-0'
        )}>
        {title}
      </SidebarGroupLabel>
      <SidebarSeparator
        className={cn(isExpanded ? 'bg-[#3b3b3b] ' : 'bg-[#3b3b3b] ml-0 pl-0')}
      />
      {isAddChatButton && <AddNewChatButton isExpanded={isExpanded} />}
      <ScrollArea className='flex-1 mb-1 overflow-y-auto' scrollThumbClassName='bg-[#555]' type='always'>
        {roomList
          .slice() // create a copy to avoid mutating the original array
          .sort((a, b) => {
            // Sort descending by lastMessageAt (newest first)
            const aTime = a.lastMessageAt
              ? new Date(a.lastMessageAt).getTime()
              : 0;
            const bTime = b.lastMessageAt
              ? new Date(b.lastMessageAt).getTime()
              : 0;
            return bTime - aTime;
          })
          .map((room) => (
            <React.Fragment key={room.roomId}>
              <ChatRoomList
                badgeLabel={room.badgeLabel}
                name={room.roomName}
                lastMessage={room.lastMessage}
                timestamp={room.lastMessageAt}
                unreadMessageCount={room.unreadMessageCount}
                members={room.members}
                userInfo={{
                  hospitalId: userInfo?.hospitalId,
                  prmdId: userInfo?.prmdId
                }}
                onSelectChatRoom={() => handleSelectRoom(room.roomId)}
                isSelected={room.roomId === currentRoomId}
                isExpanded={isExpanded}>
                {isExpanded && (
                  <div onClick={(e) => e.stopPropagation()}>
                    <ChatMessageAction chatRoom={room} className='mr-2' />
                  </div>
                )}
              </ChatRoomList>
              <SidebarSeparator
                className={cn(
                  isExpanded ? 'bg-[#3b3b3b] ' : 'bg-[#3b3b3b] ml-0 pl-0'
                )}
              />
            </React.Fragment>
          ))}
      </ScrollArea>
    </div>
  );
};
