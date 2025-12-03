export interface StaticRouteType {
  name: string;
  path: string;
  icon: React.ReactNode;
  menuNo?: number;
  element?: React.ReactNode;
  children?: StaticRouteType[];
  show?: boolean;
}

export interface RouteMenuType {
  name: string;
  path: string;
  menuNo: number;
  upperMenuNo?: number | null;
  icon?: React.ReactNode;
  element?: React.ReactNode;
  menuOrdr?: number;
  children?: RouteMenuType[];
}

/**
 * 라우트에 사용할 메뉴 타입
 */
export interface FilteredMenu {
  path: string;
  name: string;
  icon: React.ReactNode;
  menuOrdr: number;
  children?: FilteredMenu[];
}
