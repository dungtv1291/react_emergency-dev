import { z } from 'zod';
import { resourceDetailSchema } from './symptom-detail-schema';

/**
 * @description
 * 질환별 자원 응답 DTO
 *
 * @property {string} templateId - 템플릿 아이디
 * @property {string | null} hospitalId - 병원 아이디
 * @property {string} department - 진료과
 * @property {string} diagnosis - 진단명
 * @property {string} procedure - 시술명
 * @property {string} classification - 분류
 * @property {string} severity - 중증도
 * @property {string | null} synonymName - 동의어명 | 유사어
 *
 * @property {Object} severeDiseaseAvailable - 질환별 자원 가용시간 DTO
 * @property {Array<Object>} severeDiseaseAvailable.allTimeList - 24시간 가능시간 목록
 * @property {Array<Object>} severeDiseaseAvailable.regularTimeList - 정규시간 가능시간 목록
 * @property {Array<Object>} severeDiseaseAvailable.irregularTimeList - 비정규시간 가능시간 목록
 *
 * 각 목록(`allTimeList`, `regularTimeList`, `irregularTimeList`)의 항목은 `resourceTimeSchema`를 따름:
 * @property {string} resourceDiseaseId - 가용자원 아이디
 * @property {string} frequency - 빈도
 * @property {string} dayOfWeek - 요일
 * @property {number} interval - 간격(일)
 * @property {string} startTime - 시작시간
 * @property {string} endTime - 종료시간
 * @property {string} remarks - 비고
 */

export const resourceCoreSymptomSchema = z.object({
  // department: z.string(),
  // imgUrl: z.string(),
  // synonymName: z.string().nullable(),
  // diagnosis: z.string(),
  // templateId: z.string(),
  // procedure: z.string().nullable(),
  ...resourceDetailSchema.shape,
  available: z.boolean()
});

/**
 * @description
 *
 * 질환별 자원 응답 DTO
 *
 * @returns {Array<ResourceDiseaseSchema>} 질환별 자원 목록
 * @returns {string} templateId - 템플릿 아이디
 * @returns {string} hospitalId - 병원 아이디
 * @returns {string} department - 진료과
 * @returns {string} diagnosis - 진단명
 * @returns {string} procedure - 시술명
 * @returns {string} classification - 분류
 * @returns {string} severity - 중증도
 * @returns {string} synonymName - 동의어명 | 유사어
 */
export const responseResourceCoreSymptomSchema = z.array(
  resourceCoreSymptomSchema
);

export type ResourceCoreSymptomSchema = z.infer<
  typeof resourceCoreSymptomSchema
>;
export type ResponseResourceCoreSymptomSchema = z.infer<
  typeof responseResourceCoreSymptomSchema
>;
/**
 * @explain
 * interval은 1이상 또는 null이고,
 * interval이 1이상이면 요일(dayOfWeek)이 null이다.
 * interval이 null이면 요일(dayOfWeek)이 null이 아니다.
 */

/**
 * @Request {DELETE}
 */
export const requestResourceSymptomSchema = z.array(
  z.object({
    resourceDiseaseId: z.coerce.number() // 문자열을 숫자로 강제 변환
  })
);

export type RequestResourceSymptomSchema = z.infer<
  typeof requestResourceSymptomSchema
>;
