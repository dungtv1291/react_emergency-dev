import { MenuItemSchema } from '@/global-schema/menu/menu-schema';
import { FilteredMenu } from '@/routes/types';
import { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useGlobalAuthStore } from '../global-state/store/use-global-auth-store';

interface RouteGuardProps {
  children: ReactNode;
  filteredMenus: FilteredMenu[];
  mainMenu?: MenuItemSchema;
}

/**
 * 라우팅 가드 컴포넌트
 * - 인증 상태 확인
 * - 메뉴 권한 확인
 * - 리다이렉션 처리
 */
export function RouteGuard({
  children,
  filteredMenus,
  mainMenu
}: RouteGuardProps) {
  const { isAuthenticated, loginMode, userInfo } = useGlobalAuthStore();
  // 인증되지 않았다면 인증 페이지로 리디렉션
  if (!isAuthenticated || (!loginMode && (userInfo?.authorCode === 'ROLE_ADMIN' || userInfo?.authorCode === 'ROLE_DOC_SUPER'))) {
    return <Navigate to='/auth' replace />;
  }

  // 현재 경로가 접근 가능한 메뉴인지 확인
  const currentPath = location.pathname;
  const isAuthorized =
    currentPath === '/' ||
    currentPath === '/auth' ||
    filteredMenus.some((route) => {
      // 현재 경로가 메뉴의 경로와 일치하는지 확인
      const routePath = route.path.startsWith('/')
        ? route.path
        : `/${route.path}`;
      if (currentPath === routePath) return true;

      // 하위 메뉴 확인
      if (route.children && route.children.length > 0) {
        return route.children.some((child) => {
          const childPath = child.path.startsWith('/')
            ? child.path
            : `/${child.path}`;
          return currentPath === childPath;
        });
      }

      return false;
    });

  // 권한이 없는 경로에 접근한 경우
  if (!isAuthorized && mainMenu?.menuPath) {
    // 메인 메뉴로 리디렉션
    const path = mainMenu.menuPath.startsWith('/')
      ? mainMenu.menuPath
      : `/${mainMenu.menuPath}`;
    return <Navigate to={path} replace />;
  }

  // 루트 경로('/')에 접근했을 때 메인 메뉴로 리디렉션
  if (location.pathname === '/' && mainMenu?.menuPath) {
    const path = mainMenu.menuPath.startsWith('/')
      ? mainMenu.menuPath
      : `/${mainMenu.menuPath}`;
    return <Navigate to={path} replace />;
  }

  // 모든 조건을 통과하면 자식 컴포넌트 렌더링
  return <>{children}</>;
}
