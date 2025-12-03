import { FilteredMenu, RouteMenuType, StaticRouteType } from '@/routes/types';

export function getFilteredMenus({
  headMenusWithSubmenus,
  staticRoutes
}: {
  headMenusWithSubmenus: RouteMenuType[];
  staticRoutes: StaticRouteType[];
}): FilteredMenu[] {
  // API 메뉴와 정적 라우트 정보를 병합
  const mergedMenus = headMenusWithSubmenus
    .filter((apiMenu) =>
      // API 메뉴의 menuNo가 정적 라우트에 존재하는지 확인
      staticRoutes.some((route) => route.menuNo === apiMenu.menuNo)
    )
    .map((apiMenu) => {
      // 해당 API 메뉴와 일치하는 정적 라우트 찾기
      const matchingStaticRoute = staticRoutes.find(
        (route) => route.menuNo === apiMenu.menuNo && route.show !== false
      );

      if (!matchingStaticRoute) return null;

      // 필요한 속성만 추출하여 새 객체 생성
      const filteredMenu: FilteredMenu = {
        path: apiMenu.path,
        name: apiMenu.name,
        icon: matchingStaticRoute.icon, // 아이콘은 정적 라우트에서 가져옴
        menuOrdr: apiMenu.menuOrdr || 0 // menuOrdr이 없으면 0으로 기본값 설정
      };

      // 하위 메뉴가 있는 경우 동일한 방식으로 처리
      if (
        apiMenu.children &&
        apiMenu.children.length > 0 &&
        matchingStaticRoute.children
      ) {
        const filteredChildren = apiMenu.children
          .map((apiChild) => {
            // API 하위 메뉴와 일치하는 정적 하위 라우트 찾기
            const matchingStaticChild = matchingStaticRoute.children?.find(
              (staticChild) => {
                // path로 비교
                const normalizedApiPath = apiChild.path.startsWith('/')
                  ? apiChild.path.substring(1)
                  : apiChild.path;
                const normalizedStaticPath = staticChild.path.startsWith('/')
                  ? staticChild.path.substring(1)
                  : staticChild.path;
                return normalizedApiPath === normalizedStaticPath;
              }
            );

            if (!matchingStaticChild) return null;

            // 필요한 속성만 추출하여 하위 메뉴 객체 생성
            return {
              path: apiChild.path,
              name: apiChild.name,
              icon: matchingStaticChild.icon, // 아이콘은 정적 라우트에서 가져옴
              menuOrdr: apiChild.menuOrdr || 0 // menuOrdr이 없으면 0으로 기본값 설정
            };
          })
          .filter((item): item is FilteredMenu => item !== null) // null 항목 제거 및 타입 가드
          .sort((a, b) => a.menuOrdr - b.menuOrdr); // menuOrdr로 정렬

        if (filteredChildren.length > 0) {
          filteredMenu.children = filteredChildren;
        }
      }

      return filteredMenu;
    })
    .filter((item): item is FilteredMenu => item !== null); // null 항목 제거 및 타입 가드

  // menuOrdr로 정렬하여 최종 결과 반환
  return mergedMenus.sort((a, b) => a.menuOrdr - b.menuOrdr);
}
