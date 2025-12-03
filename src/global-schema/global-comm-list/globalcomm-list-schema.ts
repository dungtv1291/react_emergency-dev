import { z } from 'zod';

/**
 * 공통 코드 목록 스키마
 *
 * @property {number} id - ID
 * @property {string} codeId - 코드 ID
 * @property {string} codeName - 코드명
 * @property {string} detailCode - 상세 코드
 * @property {string} detailCodeName - 상세 코드명
 * @property {string} detailCodeDc - 상세 코드 설명
 * @property {number} seq - 순서
 * @property {boolean} useAt - 사용 여부 (true = 사용, false = 미사용:display:none)
 */
export const globalCommListSchema = z.object({
  id: z.number(),
  codeId: z.string(),
  codeName: z.string(),
  detailCode: z.string(),
  detailCodeName: z.string(),
  detailCodeDc: z.string(),
  seq: z.number(),
  useAt: z.boolean()
});

export const responseGlobalCommListSchema = z.array(globalCommListSchema);

export type GlobalCommList = z.infer<typeof globalCommListSchema>;
export type ResponseGlobalCommListSchema = z.infer<
  typeof responseGlobalCommListSchema
>;
