import {
  MenuItemSchema,
  ResponseSubMenusSchema
} from '@/global-schema/menu/menu-schema';
import {
  createGlobalMenuSubmenuQueryOption,
  globalMenuHeadQueryOption,
  globalMenuMainQueryOption
} from '@/global-state/query/options/use-global-menu-option';
import { useGlobalAuthStore } from '@/global-state/store/use-global-auth-store';
import { RouteMenuType } from '@/routes/types';

import { MENU_SESSION_STORAGE } from '@/utils/menu-storage-utils';
import { keepPreviousData, useQueries, useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';

// 서브메뉴를 저장할 때 사용할 타입 정의
type SubmenusMap = Record<number, ResponseSubMenusSchema>;

/**
 * 메뉴 데이터를 가져오고 관리하는 훅
 * @returns 메뉴 데이터와 상태
 */
export const useGlobalMenuQuery = () => {
  const userInfo = useGlobalAuthStore((state) => state.userInfo);
  // const { setHeadMenus, setIsLoading, setError } = useGlobalMenuStore();

  // 헤더 메뉴 쿼리
  const headMenusQuery = useQuery({
    ...globalMenuHeadQueryOption,
    // 세션에 데이터가 없을 때만 쿼리 실행
    enabled: !MENU_SESSION_STORAGE.hasMenuData() && !!userInfo,
    // 세션에 저장된 데이터로 초기화
    initialData: MENU_SESSION_STORAGE.getHeadMenus() || undefined,
    staleTime: Infinity,
    gcTime: Infinity,
    placeholderData: keepPreviousData
  });

  // 메인 메뉴 쿼리
  const mainMenuQuery = useQuery({
    ...globalMenuMainQueryOption,
    // 세션에 데이터가 없을 때만 쿼리 실행
    enabled: !MENU_SESSION_STORAGE.getMainMenu() && !!userInfo,
    // 세션에 저장된 데이터로 초기화
    initialData: MENU_SESSION_STORAGE.getMainMenu() || undefined,
    staleTime: Infinity,
    gcTime: Infinity,
    placeholderData: keepPreviousData
  });

  // 상위 메뉴 필터링 (upperMenuNo가 null인 항목)
  const parentMenus = headMenusQuery.data
    ? headMenusQuery.data
        .filter((menu) => menu.upperMenuNo === null)
        // menuOrdr 기준으로 정렬
        .sort((a, b) => (a.menuOrdr || 0) - (b.menuOrdr || 0))
    : [];

  // 각 상위 메뉴에 대한 서브메뉴 쿼리
  const subMenusQueries = useQueries({
    queries: parentMenus.map((menu) => {
      // menu.menuNo가 존재하는 경우에만 쿼리 생성
      if (!menu.menuNo) {
        return {
          queryKey: ['skip-token'],
          enabled: false
        };
      }

      return {
        ...createGlobalMenuSubmenuQueryOption(menu.menuNo),
        // 세션에 데이터가 없을 때만 쿼리 실행
        enabled: !MENU_SESSION_STORAGE.hasSubmenuData() && !!userInfo,
        // 세션에 저장된 데이터로 초기화
        initialData: MENU_SESSION_STORAGE.getSubmenu(menu.menuNo) || undefined,
        staleTime: Infinity,
        gcTime: Infinity
      };
    })
  });

  // 데이터가 변경될 때 세션 스토리지에 저장
  useEffect(() => {
    if (headMenusQuery.data) {
      MENU_SESSION_STORAGE.setHeadMenus(headMenusQuery.data);
    }
  }, [headMenusQuery.data]);

  // 메인 메뉴 데이터 저장
  useEffect(() => {
    if (mainMenuQuery.data) {
      MENU_SESSION_STORAGE.setMainMenu(mainMenuQuery.data);
    }
  }, [mainMenuQuery.data]);

  // 서브메뉴 데이터 저장
  useEffect(() => {
    if (parentMenus.length > 0 && subMenusQueries.length > 0) {
      // 모든 서브메뉴를 하나의 객체로 관리
      const submenusMap: SubmenusMap = {};

      parentMenus.forEach((menu, index) => {
        // null 체크 추가
        if (menu.menuNo !== undefined && subMenusQueries[index]?.data) {
          // menu.menuNo를 키로 하여 데이터 저장
          const submenuData = subMenusQueries[index]
            .data as ResponseSubMenusSchema;
          submenusMap[menu.menuNo] = submenuData;
        }
      });

      // 모든 서브메뉴를 한 번에 저장
      MENU_SESSION_STORAGE.setAllSubmenus(submenusMap);
    }
    return () => {
      MENU_SESSION_STORAGE.clearSubmenuData();
    };
  }, [parentMenus]);

  // 로딩 상태 계산
  const isLoading =
    (headMenusQuery.isLoading && !headMenusQuery.data) ||
    (mainMenuQuery.isLoading && !mainMenuQuery.data) ||
    subMenusQueries.some((q) => q.isLoading && !q.data);

  // 에러 상태 계산
  const error =
    headMenusQuery.error ||
    mainMenuQuery.error ||
    subMenusQueries.find((q) => q.error)?.error;

  // 메뉴 데이터와 서브메뉴 매핑 처리
  const headMenusWithSubmenus: RouteMenuType[] = parentMenus.map((menu) => {
    // 기본 RouteMenuType 객체 생성
    const routeMenu: RouteMenuType = {
      name: menu.menuNm,
      path: menu.menuPath.startsWith('/')
        ? menu.menuPath.substring(1)
        : menu.menuPath,
      menuNo: menu.menuNo,
      menuOrdr: menu.menuOrdr || 0 // menuOrdr 추가 및 기본값 설정
    };

    // 상위 메뉴의 menuNo를 기준으로 모든 서브메뉴 쿼리 결과에서 해당하는 하위 메뉴 찾기
    const allSubmenus = subMenusQueries
      .filter((query) => {
        return query.data && Array.isArray(query.data) && query.data.length > 0;
      })
      .flatMap((query) => (query.data || []) as ResponseSubMenusSchema);

    // 현재 상위 메뉴의 menuNo와 일치하는 upperMenuNo를 가진 서브메뉴 필터링
    const matchingSubmenus = allSubmenus
      .filter((submenu) => submenu.upperMenuNo === menu.menuNo)
      .sort((a, b) => (a.menuOrdr || 0) - (b.menuOrdr || 0)); // 정렬

    // 서브메뉴가 있으면 children 추가
    if (matchingSubmenus.length > 0) {
      routeMenu.children = matchingSubmenus.map((submenu: MenuItemSchema) => {
        const childMenu = {
          name: submenu.menuNm,
          path: submenu.menuPath.startsWith('/')
            ? submenu.menuPath.substring(1)
            : submenu.menuPath,
          menuNo: submenu.menuNo,
          upperMenuNo: submenu.upperMenuNo,
          menuOrdr: submenu.menuOrdr || 0 // menuOrdr 추가 및 기본값 설정
        };

        return childMenu;
      });
    }

    return routeMenu;
  });

  return {
    headMenusWithSubmenus,
    mainMenu: mainMenuQuery.data,
    isLoading,
    error,
    // 모든 쿼리를 강제로 다시 실행하는 함수
    refetchAll: () => {
      // 세션 스토리지의 모든 메뉴 데이터 삭제
      MENU_SESSION_STORAGE.clearAllMenuData();

      // 쿼리 다시 실행
      headMenusQuery.refetch();
      mainMenuQuery.refetch();
      subMenusQueries.forEach((q) => q.refetch());
    }
  };
};
