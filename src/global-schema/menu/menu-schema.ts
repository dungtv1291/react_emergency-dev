import { z } from 'zod';

/**
 * 메뉴 항목 스키마
 */
export const menuItemSchema = z.object({
  authorCode: z.string().nullable(),
  menuNo: z.number(),
  upperMenuNo: z.number().nullable(),
  menuNm: z.string(),
  menuDc: z.string(),
  menuOrdr: z.number(),
  menuPath: z.string()
});
export type MenuItemSchema = z.infer<typeof menuItemSchema>;
/**
 * 헤더 메뉴 응답 스키마
 */
export const responseHeadMenusSchema = z.array(menuItemSchema);
export type ResponseHeadMenusSchema = z.infer<typeof responseHeadMenusSchema>;

/**
 * 서브 메뉴 응답 스키마
 */
export const responseSubMenusSchema = z.array(menuItemSchema);
export type ResponseSubMenusSchema = z.infer<typeof responseSubMenusSchema>;

/**
 * 메인 메뉴 응답 스키마
 */
export const responseMainMenuSchema = menuItemSchema;
export type ResponseMainMenuSchema = z.infer<typeof responseMainMenuSchema>;
