import { authFetch } from '@/api/authService';
import { CreateQueryOptions } from '@/global-state/types/global-create-query-options';
import { MENU_API_URL } from '@/routes/constant';

/**
 * 헤더 메뉴 데이터 가져오기
 * @param queryKey TanStack Query에서 제공한 쿼리 키
 * @param schema 파싱할 스키마
 * @returns 헤더 메뉴 데이터
 */
export const fetchHeadMenus = async <T>({
  queryKey,
  schema
}: CreateQueryOptions<T>) => {
  const [_, endpoint] = queryKey;
  try {
    const res = await authFetch(`${MENU_API_URL}/${endpoint}`);
    const data = schema.parse(res);
    return data;
  } catch (error) {
    console.error('Error fetching head menus:', error);
    throw error;
  }
};

/**
 * 서브 메뉴 데이터 가져오기
 * @param queryKey TanStack Query에서 제공한 쿼리 키
 * @param schema 파싱할 스키마
 * @returns 서브 메뉴 데이터
 */
export const fetchSubMenus = async <T>({
  queryKey,
  schema
}: CreateQueryOptions<T>) => {
  const [_, endpoint, upperMenuId] = queryKey;
  try {
    const res = await authFetch(
      `${MENU_API_URL}/${endpoint}?upperMenuId=${upperMenuId}`
    );
    const data = schema.parse(res);
    return data;
  } catch (error) {
    console.error('Error fetching sub menus:', error);
    throw error;
  }
};

/**
 * 메인 메뉴 데이터 가져오기
 * @param queryKey TanStack Query에서 제공한 쿼리 키
 * @param schema 파싱할 스키마
 * @returns 메인 메뉴 데이터
 */
export const fetchMainMenu = async <T>({
  queryKey,
  schema
}: CreateQueryOptions<T>) => {
  const [_, endpoint] = queryKey;
  try {
    const res = await authFetch(`${MENU_API_URL}/${endpoint}`);
    const data = schema.parse(res);
    return data;
  } catch (error) {
    console.error('Error fetching main menu:', error);
    throw error;
  }
};
