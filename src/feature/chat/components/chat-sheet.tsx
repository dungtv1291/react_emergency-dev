import { Button } from '@/components/ui/button';
import { Sheet, SheetContent } from '@/components/ui/sheet';
import {
  Sidebar,
  SidebarProvider,
  SidebarTrigger
} from '@/components/ui/sidebar';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger
} from '@/components/ui/tooltip';
import {
  setGlobalChatSheetClose,
  useGlobalChatSheetStore
} from '@/feature/chat/state/store/use-chat-sheet-store';
import { cn } from '@/lib/utils';
import React from 'react';
import { useChatSidebarStore } from '../state/store/use-chat-sidebar-store';
import { ChatCurrentRoom } from './chat-current-room';
import { ChatInsetContainer } from './chat-inset-container';
import { ChatSidebarRoomGroups } from './chat-sidebar-room-groups';
import { X } from 'lucide-react';
import { chatRoomStoreMethods } from '../state/store/use-chat-room-store';

const SIDEBAR_WIDTH = '30rem';
const SIDEBAR_WIDTH_ICON = '3rem';
const SIDEBAR_MARGIN_TOP = '40px';

export const ChatSheet = () => {
  const isOpen = useGlobalChatSheetStore((state) => state.isOpen);
  const isSidebarOpen = useChatSidebarStore((state) => state.isOpen);
  const toggleSidebar = useChatSidebarStore((state) => state.toggle);
  const openSidebar = useChatSidebarStore((state) => state.open);

  React.useEffect(() => {
    // 채팅 시트가 열릴 때 사이드바를 닫습니다.
    if (!isOpen && chatRoomStoreMethods.getCurrentRoomId() !== null) {
      setTimeout(() => {
        chatRoomStoreMethods.setCurrentRoomId(null);
        if (!isSidebarOpen) {
          openSidebar();
        }
      }, 100);
    }
  }, [isOpen, isSidebarOpen]);
  return (
    <Sheet
      open={isOpen}
      modal={false}
      onOpenChange={(open) => !open && setGlobalChatSheetClose()}>
      {/* 
        Sheet 외부의 상호작용(onPointerDownOutside, onFocusOutside) 시 기본적으로 Sheet가 닫힙니다.
        하지만 Dialog나 DropdownMenu와 같이 Portal을 사용하여 DOM의 다른 위치에 렌더링되는 UI 컴포넌트와의
        상호작용은 Sheet 외부 클릭으로 간주되어, 의도치 않게 Sheet가 닫히는 현상이 발생합니다.
        이를 방지하기 위해, 이벤트 타겟이 'dialog' 또는 'menu' 역할을 하는 요소 내부에 있을 경우,
        preventDefault()를 호출하여 Sheet가 닫히는 기본 동작을 막습니다.
      */}
      <SheetContent
        className={cn(
          'p-0 flex mt-10 sm:max-w-[480px] -right-12 md:right-0 translate-y-0',
          '[&>button]:hidden' // close 버튼 숨기기
        )}
        onPointerDownOutside={(e) => {
          const target = e.target as HTMLElement;
          if (
            target.closest('[role="dialog"]') ||
            target.closest('[role="menu"]')
          ) {
            e.preventDefault();
          }
        }}
        onFocusOutside={(e) => {
          const target = e.target as HTMLElement;
          if (
            target.closest('[role="dialog"]') ||
            target.closest('[role="menu"]')
          ) {
            e.preventDefault();
          }
        }}>
        <SidebarProvider
          open={isSidebarOpen}
          style={
            {
              '--sidebar-width': SIDEBAR_WIDTH,
              '--sidebar-width-icon': SIDEBAR_WIDTH_ICON
            } as React.CSSProperties
          }
          className='block bg-zinc-800'>
          {/* 채팅 창 */}
          <ChatInsetContainer
            SIDEBAR_WIDTH_ICON={SIDEBAR_WIDTH_ICON}
            SIDEBAR_MARGIN_TOP={SIDEBAR_MARGIN_TOP}>
            <ChatCurrentRoom />
          </ChatInsetContainer>
          {/* 채팅 방 sidebar */}
          <Sidebar
            side='right'
            collapsible='icon'
            className='custom-scrollbar flex dark:bg-[#29292c] h-full'>
            <div className='flex items-center justify-between px-2.5 h-14 dark:bg-[#333336] '>
              <span
                className={cn(
                  'text-[#D5D5D5]',
                  isSidebarOpen ? 'block' : 'hidden'
                )}>
                채팅방 목록
              </span>
              <div className='flex items-center'>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <SidebarTrigger
                        onClick={() => toggleSidebar()}
                        className={cn(
                          'hover:bg-transparent',
                          isSidebarOpen ? 'hidden' : 'flex items-center'
                        )}
                      />
                    </TooltipTrigger>
                    <TooltipContent
                      side='left'
                      sideOffset={-3}
                      className='text-sm bg-black dark:text-gray-300'>
                      채팅목록 보기
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
                <Button
                  className='dark:text-[#d2d2d2] flex items-center justify-center p-2'
                  variant='ghost'
                  onClick={() => setGlobalChatSheetClose()}>
                  <X />
                </Button>
              </div>
            </div>
            <div className='h-[calc(100%-56px)]'>
              <ChatSidebarRoomGroups />
            </div>
          </Sidebar>
        </SidebarProvider>
      </SheetContent>
    </Sheet>
  );
};
