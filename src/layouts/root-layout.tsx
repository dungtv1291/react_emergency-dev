import { staticRoutes } from '@/routes/routes';
import { RouteGuard } from '@/routes/routes-guard';
import React from 'react';

import { chatRoomListQueryOption } from '@/feature/chat/state/query/options/fetch-chat-room-list-option';
import { useFetchChatRoomListQuery } from '@/feature/chat/state/query/use-fetch-chat-room-list';
import { useGlobalGetListQuery } from '@/global-state/query/use-global-get-list-query';
import { useGlobalAuthStore } from '@/global-state/store/use-global-auth-store';
import { isAdminOrDocRole } from '@/utils/fetch-guard';
import { useGlobalMenuQuery } from '../global-state/query/use-global-menu-query';
import { AppLayout } from './app-layout';
import { MainContent } from './main-content';
import { getFilteredMenus } from './utils';
import { FileUser, UserCog } from 'lucide-react';

export default function RootLayout() {
  const userInfo = useGlobalAuthStore((state) => state?.userInfo);

  // 채팅방 목록 조회
  useFetchChatRoomListQuery({
    ...chatRoomListQueryOption,
    staleTime: Infinity,
    gcTime: Infinity,
    enabled: isAdminOrDocRole(userInfo?.authorCode)
  });
  // 전역 데이터 쿼리 - 앱 초기화에 필요한 데이터
  useGlobalGetListQuery();

  // 메뉴 데이터 가져오기
  const { headMenusWithSubmenus, mainMenu, isLoading, error } =
    useGlobalMenuQuery();

  // headMenusWithSubmenus와 정적 routes를 menuNo 기준으로 필터링
  const filteredMenus = React.useMemo(
    () =>
      getFilteredMenus({
        headMenusWithSubmenus,
        staticRoutes: staticRoutes
      }),
    [headMenusWithSubmenus, staticRoutes]
  );
  const indexMenuAdmin = filteredMenus.findIndex(
    (menu) => menu.name === '서비스관리'
  );
  filteredMenus.splice(indexMenuAdmin, 1);

  if (userInfo?.authorCode === 'ROLE_ADMIN') {
    // if (indexMenuAdmin !== -1) {
    //   filteredMenus.push({
    //     name: '서비스관리',
    //     path: '/admin/patient',
    //     menuOrdr: 1,
    //     icon: <UserCog size={26} />,
    //     children: [
    //       {
    //         path: 'admin/patient',
    //         name: '이송환자관리 / 병상관리',
    //         menuOrdr: 1,
    //         icon: <User size={22} />
    //       },
    //       {
    //         path: 'membership',
    //         name: '회원관리',
    //         menuOrdr: 2,
    //         icon: <FileUser size={22} />
    //       }
    //     ]
    //   });
    // }
    filteredMenus.push({
      name: '서비스관리',
      path: '/admin/patient',
      menuOrdr: 1,
      icon: <UserCog size={26} />,
      children: [
        {
          path: 'membership',
          name: '회원관리',
          menuOrdr: 2,
          icon: <FileUser size={22} />
        }
      ]
    });
  }

  // if (userInfo?.authorCode === 'ROLE_DOC_SUPER') {
  //   if (indexMenuAdmin !== -1) {
  //     filteredMenus.push({
  //       name: '서비스관리',
  //       path: '/admin/patient',
  //       menuOrdr: 1,
  //       icon: <UserCog size={26} />,
  //       children: [
  //         {
  //           path: 'admin/patient',
  //           name: '이송환자관리',
  //           menuOrdr: 1,
  //           icon: <User size={22} />
  //         }
  //       ]
  //     });
  //   }
  // }
  // filteredMenus.push({
  //   name: '지역현황',
  //   path: 'area-status',
  //   menuOrdr: 10000000,
  //   icon: <Map size={26} />
  // });

  return (
    <RouteGuard filteredMenus={filteredMenus} mainMenu={mainMenu}>
      <AppLayout routes={filteredMenus}>
        <MainContent
          isLoading={isLoading}
          error={error}
          headMenus={filteredMenus}
        />
      </AppLayout>
    </RouteGuard>
  );
}
