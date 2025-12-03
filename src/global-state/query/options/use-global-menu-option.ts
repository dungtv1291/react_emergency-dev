import {
  fetchHeadMenus,
  fetchMainMenu,
  fetchSubMenus
} from '@/api/menu-service';
import {
  ResponseHeadMenusSchema,
  ResponseMainMenuSchema,
  ResponseSubMenusSchema,
  responseHeadMenusSchema,
  responseMainMenuSchema,
  responseSubMenusSchema
} from '@/global-schema/menu/menu-schema';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';
import { createQueryOptions } from '../create-query-option/create-query-option';
/**
 * @Description
 * 메뉴 관련 queryOptions
 *
 * 사용 예시:
 * const queryClient = useQueryClient();
 * queryClient.prefetchQuery(globalMenuHeadQueryOption);
 * queryClient.setQueryData(globalMenuHeadQueryOption.queryKey, data);
 */

/**
 * 헤더 메뉴 queryOption
 */
export const globalMenuHeadQueryOption =
  createQueryOptions<ResponseHeadMenusSchema>({
    queryKey: createQueryKey.menu.head(),
    schema: responseHeadMenusSchema,
    fn: fetchHeadMenus
  });

/**
 * 서브 메뉴 queryOption 생성 함수
 * @param upperMenuId 상위 메뉴 ID
 * @returns
 */
export const createGlobalMenuSubmenuQueryOption = (upperMenuId: number) =>
  createQueryOptions<ResponseSubMenusSchema>({
    queryKey: createQueryKey.menu.submenu(upperMenuId) as string[],
    schema: responseSubMenusSchema,
    fn: fetchSubMenus
  });

/**
 * 메인 메뉴 queryOption
 */
export const globalMenuMainQueryOption =
  createQueryOptions<ResponseMainMenuSchema>({
    queryKey: createQueryKey.menu.main(),
    schema: responseMainMenuSchema,
    fn: fetchMainMenu
  });
