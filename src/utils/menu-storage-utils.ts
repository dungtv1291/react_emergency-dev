import {
  ResponseHeadMenusSchema,
  ResponseMainMenuSchema,
  ResponseSubMenusSchema
} from '@/global-schema/menu/menu-schema';
import { sessionStorageUtil } from './storage-utils';

// 메뉴 데이터 스토리지 키
export const menuSessionKeys = {
  HEAD: 'MENU_HEAD_DATA',
  MAIN: 'MENU_MAIN_DATA',
  SUBMENU: 'MENU_SUBMENU_DATA' // 모든 서브메뉴를 하나의 키로 저장
};

/**
 * 메뉴 데이터 저장 및 관리를 위한 유틸리티
 */
export const MENU_SESSION_STORAGE = {
  // 헤더 메뉴 관련 메서드
  getHeadMenus: (): ResponseHeadMenusSchema | null =>
    sessionStorageUtil.get<ResponseHeadMenusSchema>(menuSessionKeys.HEAD),

  setHeadMenus: (menus: ResponseHeadMenusSchema) =>
    sessionStorageUtil.set(menuSessionKeys.HEAD, menus),

  // 메인 메뉴 관련 메서드
  getMainMenu: (): ResponseMainMenuSchema | null =>
    sessionStorageUtil.get<ResponseMainMenuSchema>(menuSessionKeys.MAIN),

  setMainMenu: (menu: ResponseMainMenuSchema) =>
    sessionStorageUtil.set(menuSessionKeys.MAIN, menu),

  // 서브메뉴 관련 메서드
  getAllSubmenus: (): Record<number, ResponseSubMenusSchema> | null =>
    sessionStorageUtil.get<Record<number, ResponseSubMenusSchema>>(
      menuSessionKeys.SUBMENU
    ),

  // 특정 메뉴의 서브메뉴 데이터 가져오기
  getSubmenu: (menuNo: number): ResponseSubMenusSchema | null => {
    const allSubmenus = sessionStorageUtil.get<
      Record<number, ResponseSubMenusSchema>
    >(menuSessionKeys.SUBMENU);
    return allSubmenus ? allSubmenus[menuNo] || null : null;
  },

  // 모든 서브메뉴 데이터 설정
  setAllSubmenus: (submenus: Record<number, ResponseSubMenusSchema>) => {
    sessionStorageUtil.set(menuSessionKeys.SUBMENU, submenus);
  },

  // 모든 메뉴 데이터 삭제
  clearAllMenuData: () => {
    // 기본 방식으로 삭제 시도
    sessionStorageUtil.remove(menuSessionKeys.HEAD);
    sessionStorageUtil.remove(menuSessionKeys.MAIN);
    sessionStorageUtil.remove(menuSessionKeys.SUBMENU);
  },

  // 특정 메뉴의 서브메뉴 데이터만 삭제
  clearSubmenuData: () => {
    sessionStorageUtil.remove(menuSessionKeys.SUBMENU);
  },

  // 메뉴 데이터가 저장되어 있는지 확인
  hasMenuData: () => {
    return !!sessionStorageUtil.get(menuSessionKeys.HEAD);
  },

  // 특정 메뉴의 서브메뉴 데이터가 저장되어 있는지 확인
  hasSubmenuData: () => {
    const submenus = sessionStorageUtil.get(menuSessionKeys.SUBMENU);
    // 데이터가 없거나, 빈 객체인 경우 false 반환
    return !!submenus && Object.keys(submenus).length > 0;
  }
};

/**
 * 로그아웃 시 메뉴 데이터 삭제 처리를 위한 훅
 * auth-storage-utils의 clearTokens와 함께 사용하면 좋습니다.
 */
export const clearMenuDataOnLogout = () => {
  MENU_SESSION_STORAGE.clearAllMenuData();
};
