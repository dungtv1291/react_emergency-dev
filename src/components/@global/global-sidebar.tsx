import {
  toggleGlobalChatSheet,
  useGlobalChatSheetStore
} from '@/feature/chat/state/store/use-chat-sheet-store';
import { TransferNotificationContainer } from '@/feature/transfer-notification/components/transfer-notification-container';
import { useGlobalAuthStore } from '@/global-state/store/use-global-auth-store';
import { cn } from '@/lib/utils';
import { FilteredMenu } from '@/routes/types';
import { LogIn, MenuIcon } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger
} from '../ui/dropdown-menu';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar
} from '../ui/sidebar';
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip';
import { useChatRoomStore } from '@/feature/chat/state/store/use-chat-room-store';
import { openGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import { FormMemberInformation } from '@/pages/auth/components/info-form/member-information-form';
import { SelectHospitalChangeAdmin } from '@/pages/auth/components/info-form/select-hospital-change-admin';
interface GlobalSidebarProps {
  routes: FilteredMenu[];
}

export function GlobalSidebar({ routes }: GlobalSidebarProps) {
  const isAuthenticated = useGlobalAuthStore((state) => state.isAuthenticated);
  const location = useLocation();
  const { toggleSidebar, state } = useSidebar();
  const totalMessageUnread = useChatRoomStore((state) =>
    state.getTotalMessageUnread()
  );
  const { loginMode } = useGlobalAuthStore();


  const [selectedPage, setSelectedPage] = useState<string | null>(null);

  const isChatSheetOpen = useGlobalChatSheetStore((state) => state.isOpen);
  useEffect(() => {
    const currentRoute = routes.find((r) => location.pathname === `/${r.path}`);
    if (currentRoute) {
      setSelectedPage(currentRoute.name);
    } else {
      const childRoute = routes
        .flatMap((r) => r.children || [])
        .find((c) => location.pathname === `/${c.path}`);
      if (childRoute) setSelectedPage(childRoute.name);
    }
  }, [location.pathname, routes]);

  // 사이드바가 축소되었는지 여부
  const isCollapsed = state === 'collapsed';

  return (
    <div
      className={`${isCollapsed ? '' : 'w-[10rem]'} transition-all duration-300`}>
      {/* 767px 이하일때 block 처리 */}
      <div className='fixed top-[5px] right-2 z-[11] flex gap-2 items-center justify-between'>
        <div className='flex items-center justify-center gap-3 md:ml-auto cursor-pointer'>
          {loginMode === 'admin' && (
            <SelectHospitalChangeAdmin />
          )}

          <div className='flex-shrink-0 relative'>
            <TransferNotificationContainer />
          </div>
          <div className='flex-shrink-0 relative'>
            {totalMessageUnread > 0 && (
              <div className='text-[10px] !leading-[10px] cursor-pointer absolute -top-[2px] -right-[2px] h-[12px] min-w-[12px] px-[3px] flex items-center justify-center rounded-full bg-blue-500 text-white'>
                {totalMessageUnread}
              </div>
            )}
            {!isChatSheetOpen ? (
              <img
                src='/patient/images/ico_comment.png'
                alt='채팅창열기'
                className='w-7'
                onClick={() => toggleGlobalChatSheet()}
              />
            ) : (
              <span>
                <img
                  src='/patient/images/ico_comment_on.png'
                  alt='채팅창닫기'
                  className='w-7'
                />
              </span>
            )}
          </div>
        </div>
      </div>
      <Sidebar
        className={cn(
          'fixed left-0 top-0 h-screen transition-all duration-300 w-[10rem]'
        )}
        collapsible='icon'>
        <SidebarHeader className='bg-black font-stre'>
          <SidebarMenu>
            <MenuIcon
              className='cursor-pointer text-[#777777] hover:text-white ml-1'
              onClick={toggleSidebar}
            />
            {/* 사이드바가 축소되었을 때만 페이지 이름 표시 */}
            {isCollapsed && (
              <React.Fragment>
                <span
                  className='dark:text-white text-base font-semibold fixed w-full left-12 dark:bg-[#222326] 
            top-0 h-10 flex items-center px-3 border dark:border-solid-[#000000]'>
                  {selectedPage || '선택된 페이지 없음'}
                </span>
              </React.Fragment>
            )}
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup className='p-0'>
            <SidebarMenu>
              {routes.map((route) => {
                if (route.children && route.children.length > 0)
                  return (
                    <AdminSideGroup
                      routes={route}
                      isCollapsed={isCollapsed}
                      key={route.path}
                    />
                  );
                return (
                  <NavMain
                    route={route}
                    isCollapsed={isCollapsed}
                    key={route.path}
                  />
                );
              })}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
        {/* 회원정보 보기 버튼 */}
        <SidebarFooter className='py-8'>
          <SidebarMenu>
            {isAuthenticated ? (
              <SidebarMenuButton
                onClick={() => {
                  openGlobalDialog(FormMemberInformation, {
                    dialogContentProps: {
                      className:
                        'w-[500px] custom-scrollbar p-4 pb-2 [&>button]:bg-[#CCCCCC] [&>button]:opacity-40 [&>button]:rounded-full [&>button]:w-6 [&>button]:h-6 [&>button]:text-black'
                    }
                  });
                }}
                className='flex items-center justify-center w-full text-sm transition-colors hover:text-white group-data-[collapsible=icon]:!p-0 p-0'>
                {isCollapsed ? (
                  <Tooltip>
                    <TooltipTrigger asChild className='!p-0'>
                      <img
                        src='/patient/images/ico_circle-user.png'
                        width={24}
                        height={24}
                        alt='user-info'
                        className='cursor-pointer'
                      />
                    </TooltipTrigger>
                    <TooltipContent side='right' className='text-base bg-black'>
                      <span className='text-white'>회원정보 보기</span>
                    </TooltipContent>
                  </Tooltip>
                ) : (
                  <>
                    <img
                      src='/patient/images/ico_circle-user.png'
                      width={24}
                      height={24}
                      alt='user-info'
                      className='cursor-pointer'
                      onClick={() => {
                        openGlobalDialog(FormMemberInformation, {
                          dialogContentProps: {
                            className:
                              'w-[500px] custom-scrollbar p-4 pb-2 [&>button]:bg-[#CCCCCC] [&>button]:opacity-40 [&>button]:rounded-full [&>button]:w-6 [&>button]:h-6 [&>button]:text-black'
                          }
                        });
                      }}
                    />
                    <span>회원정보 보기</span>
                  </>
                )}
              </SidebarMenuButton>
            ) : (
              <NavLink
                to='/auth'
                className='flex items-center w-full px-2 py-2 text-sm transition-colors hover:bg-red-700 hover:text-white 
              dark:hover:bg-red-700'>
                {isCollapsed ? (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <LogIn className='mr-2' size={20} />
                    </TooltipTrigger>
                    <TooltipContent side='right' className='text-base bg-black'>
                      <span className='text-white'>로그인</span>
                    </TooltipContent>
                  </Tooltip>
                ) : (
                  <>
                    <LogIn className='mr-2' size={20} />
                    <span>로그인</span>
                  </>
                )}
              </NavLink>
            )}
          </SidebarMenu>
        </SidebarFooter>
        {/* <div className='fixed right-5 top-2.5 flex gap-2.5 items-center justify-center'>
          <div className='relative'>
            <TransferNotificationContainer />
          </div>
          <div>
            <MessageCircle
              className='cursor-pointer mb-[2px]'
              onClick={() => setGlobalChatSheetOpen()}
            />
          </div>
        </div> */}
      </Sidebar>
    </div>
  );
}

// 관리자 모드
function AdminSideGroup({
  routes,
  isCollapsed
}: {
  routes: FilteredMenu;
  isCollapsed: boolean;
}) {
  return (
    <SidebarMenu className='pl-[10px] py-3 hover:text-white dark:hover:bg-[#8C1E22] hover:bg-red-700 cursor-pointer'>
      <DropdownMenu>
        <SidebarMenuItem>
          <DropdownMenuTrigger asChild>
            {/* <SidebarMenuButton
              className='flex items-center w-full text-sm transition-colors text-[#777777] rounded-none !p-0'
              asChild> */}
            <div>
              {isCollapsed ? (
                <Tooltip>
                  <TooltipTrigger asChild>
                    {routes.icon && (
                      <span className='text-[#777777] hover:text-white flex'>
                        {routes.icon}
                      </span>
                    )}
                  </TooltipTrigger>
                  <TooltipContent
                    side='right'
                    sideOffset={-10}
                    className='bg-black text-base'>
                    <span className='text-white'>{routes.name}</span>
                  </TooltipContent>
                </Tooltip>
              ) : (
                <div
                  className=' flex items-center gap-3 text-sm cursor-pointer
                text-[#777777] hover:text-white w-full text-nowrap'>
                  {routes.icon && <span>{routes.icon}</span>}{' '}
                  <span>{routes.name}</span>
                </div>
              )}
            </div>
            {/* </SidebarMenuButton> */}
          </DropdownMenuTrigger>

          {/* 관리자모드 child */}
          <DropdownMenuContent asChild>
            <SidebarMenuSub className='bg-black'>
              {routes?.children?.map((child) => (
                <SidebarMenuSubItem key={child.path}>
                  <SidebarMenuSubButton
                    asChild
                    className='rounded-none hover:bg-red-700 hover:text-white'>
                    <NavLink
                      to={child.path}
                      className={({ isActive }) =>
                        `flex items-center w-full pl-2 py-3 text-sm transition-colors ${
                          isActive
                            ? 'bg-red-700 text-white dark:bg-[#8C1E22]'
                            : 'hover:bg-red-700 hover:text-white dark:hover:bg-[#8C1E22] text-[#777777]'
                        }`
                      }>
                      {child.icon && (
                        <span
                          className={`mr-2 ${
                            location.pathname === `/${child.path}`
                              ? 'text-white'
                              : 'hover:dark:text-white'
                          }`}>
                          {child.icon}
                        </span>
                      )}
                      <span>{child.name}</span>
                    </NavLink>
                  </SidebarMenuSubButton>
                </SidebarMenuSubItem>
              ))}
            </SidebarMenuSub>
          </DropdownMenuContent>
        </SidebarMenuItem>
      </DropdownMenu>
    </SidebarMenu>
  );
}

function NavMain({
  route,
  isCollapsed
}: {
  route: FilteredMenu;
  isCollapsed: boolean;
}) {
  return (
    <SidebarMenuItem key={route.path}>
      <NavLink
        to={route.path}
        className={({ isActive }) =>
          `flex items-center w-full pl-[10px] py-3 text-sm transition-colors [&_button]:hover:bg-transparent [&_button]:hover:text-white ${
            isActive
              ? 'bg-red-700 text-white dark:bg-[#8C1E22]'
              : 'hover:bg-red-700 hover:text-white dark:hover:bg-[#8C1E22] text-[#777777]'
          }`
        }>
        {isCollapsed ? (
          <Tooltip>
            <TooltipTrigger asChild>
              <span className='mr-2'>{route.icon}</span>
            </TooltipTrigger>
            <TooltipContent side='right' className='bg-black text-base'>
              <span className='text-white'>{route.name}</span>
            </TooltipContent>
          </Tooltip>
        ) : (
          <>
            {route.icon && (
              <span
                className={` ${
                  location.pathname === `/${route.path}`
                    ? 'text-white'
                    : 'hover:dark:text-white'
                }`}>
                {route.icon}
              </span>
            )}
            <SidebarMenuButton>
              <span>{route.name}</span>
            </SidebarMenuButton>
          </>
        )}
      </NavLink>
    </SidebarMenuItem>
  );
}
