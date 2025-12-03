import {
  SidebarContent,
  SidebarGroup,
  useSidebar
} from '@/components/ui/sidebar';
import { SidebarMenuSkeleton } from '@/components/ui/sidebar/sidebar-menu-skeleton';
import { useGlobalAuthStore } from '@/global-state/store/use-global-auth-store';
import { cn } from '@/lib/utils';
import { isAdminOrDocRole } from '@/utils/fetch-guard';
import { useQuery } from '@tanstack/react-query';
import { chatRoomListQueryOption } from '../state/query/options/fetch-chat-room-list-option';
import { useChatRoomStore } from '../state/store/use-chat-room-store';
import { ChatSidebarRoomList } from './chat-sidebar-room-list';

export const ChatSidebarRoomGroups = () => {
  const userInfo = useGlobalAuthStore((state) => state.userInfo);
  // 채팅방 목록 조회
  const { isLoading } = useQuery({
    ...chatRoomListQueryOption,
    staleTime: Infinity,
    gcTime: Infinity,
    throwOnError: (err) => {
      console.log('채팅방 목록 조회 오류 err :', err);
      return false;
    },
    enabled: isAdminOrDocRole(userInfo?.authorCode)
  });
  const transferRooms = useChatRoomStore((state) => state.transferRooms);
  
  const normalRooms = useChatRoomStore((state) => state.normalRooms);
  const { state } = useSidebar();
  const isExpanded = state === 'expanded';

  // 로딩 중이면 스켈레톤 UI 표시
  if (isLoading) {
    return (
      <SidebarContent className='py-10'>
        <SidebarGroup>
          <SidebarMenuSkeleton titleText='전원채팅' itemCount={3} />
        </SidebarGroup>
        <SidebarGroup>
          <SidebarMenuSkeleton titleText='일반(내부/외부) 채팅' itemCount={5} />
        </SidebarGroup>
      </SidebarContent>
    );
  }

  return (
    <SidebarContent className='h-[calc(100vh-100px)] flex flex-col dark:bg-[#333336] overflow-hidden'>
      <SidebarGroup
        className={cn(
          'border-t border-[#3f3f3f] p-0 h-1/2',
          isExpanded ? 'p-0' : 'border-none'
        )}>
        <ChatSidebarRoomList
          // title='전원채팅'
          title={isExpanded ? '전원채팅' : '전원'}
          rooms={transferRooms}
          isExpanded={isExpanded}
        />
      </SidebarGroup>
      <SidebarGroup
        className={cn(
          'border-t border-[#3f3f3f] p-0 h-1/2',
          isExpanded ? 'p-0 ' : 'border-none'
        )}>
        <ChatSidebarRoomList
          // title='일반(내부/외부) 채팅'
          title={isExpanded ? '일반(내부/외부) 채팅' : '일반'}
          rooms={normalRooms}
          isExpanded={isExpanded}
          isAddChatButton={true}
        />
      </SidebarGroup>
    </SidebarContent>
  );
};
