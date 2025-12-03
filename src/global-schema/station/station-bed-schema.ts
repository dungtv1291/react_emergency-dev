import { z } from 'zod';
/**
 * 병상 스키마
 *
 * @property {string} bedId - 병상 ID
 * @property {string} bedName - 병상 이름
 * @property {number | null} rowIndex - row 시작점 (nullable)
 * @property {number | null} colIndex - col 시작점 (nullable)
 * @property {number | null} rowSpan - row 크기 (nullable)
 * @property {number | null} colSpan - col 크기 (nullable)
 */
export const bedSchema = z.object({
  bedId: z.string().nullable(), // 병상 ID
  bedName: z.string().nullable(), // 병상 이름
  rowIndex: z.number().nullable(), // row 시작점 (nullable)
  colIndex: z.number().nullable(), // col 시작점 (nullable)
  rowSpan: z.number().nullable(), // row 크기 (nullable)
  colSpan: z.number().nullable() // col 크기 (nullable)
});

/**
 * 병상 구역 상태 스키마
 *
 * @property {string} isShow - 화면에 보여줄지 여부 , "1","0"
 * @property {string | null} useAt - 사용가능한 병상인지
 * @property {boolean} bedAvailable - 병상인지 아닌지
 */
export const bedZoneStatusSchema = z.object({
  isShow: z.string(), // 화면에 보여줄지 여부 , "1","0"
  useAt: z.string().nullable(), // 사용가능한 병상인지
  bedAvailable: z.boolean()
});

/**
 * 병상 구역 스키마
 *
 * @property {string} zoneId - 병상 구역 ID
 * @property {string | null} zoneName - 병상 구역 이름
 * @property {string | null} zoneColor - 병상 구역 색상 (nullable)
 * @property {string} groupType - 그룹 타입
 * @property {string} groupName - 그룹 이름
 */
export const zoneSchema = z.object({
  zoneId: z.string().nullable(), // 병상 구역 ID
  zoneName: z.string().nullable(), // 병상 구역 이름
  zoneColor: z.string().nullable(), // 병상 구역 색상 (nullable)
  groupType: z.string(),
  groupName: z.string(),
  zoneFilter: z.string() //병상 현황 응급실 전체 filter
});
export const bedZoneSchema = z.object({
  zoneBedName: z.string().nullable()
});
/**
 * 병상 구역 스키마
 */

export type BedSchema = z.infer<typeof bedSchema>;
export type ZoneSchema = z.infer<typeof zoneSchema>;
export type BedZoneStatusSchema = z.infer<typeof bedZoneStatusSchema>;
export type BedZoneSchema = z.infer<typeof bedZoneSchema>;
