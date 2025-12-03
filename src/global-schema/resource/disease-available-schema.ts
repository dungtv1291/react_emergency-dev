import { z } from 'zod';
/**
 * @description
 * 질병 가용 병원 응답 스키마
 *
 * @returns {Array<DiseaseAvailableSchema>} 병원에서 가능한 진단 목록
 * @returns {string} templateId - 템플릿 아이디
 * @returns {string} hospitalId - 병원 아이디
 * @returns {string} resourceDiseaseId - 병원별 가용자원 아이디
 * @returns {string} hospitalName - 병원 이름
 * @returns {string} hospitalTypeCodeId - 병원 분류코드 ID
 * @returns {string} hospitalTypeCodeName - 병원 분류코드 이름
 * @returns {string} emergencyRoomTel - 병원 응급실 유선 핫라인
 * @returns {string} emergencyRoomWireLessTel - 병원 응급실 무선 핫라인
 * @returns {string} department - 진료과
 * @returns {string} diagnosis - 진단명
 * @returns {string} procedure - 시술명
 * @returns {string} classification - 분류
 * @returns {string} severity - 중증도
 * @returns {string} availablePattern - 가용 패턴
 * @returns {string} frequency - 빈도
 * @returns {string} dayOfWeek - 요일
 * @returns {string} startTime - 시작 시간
 * @returns {string} endTime - 종료 시간
 * @returns {string} interval - 간격(일)
 * @returns {string} remarks - 비고
 * @returns {string} synonymName - 동의어명
 */

export const diseaseAvailableCoreSchema = z.object({
  department: z.string(),
  diagnosis: z.string(),
  severity: z.enum(['MILD', 'SEVERE']),

  hospitalTypeCodeId: z.string(),
  hospitalTypeCodeName: z.string(),
  hospitalId: z.string(),

  classification: z.string().nullable(),
  hospitalName: z.string(),
  synonymName: z.string().nullable()
});

export const diseaseAvailableSchema = z.object({
  ...diseaseAvailableCoreSchema.shape,
  availablePattern: z.string(),
  frequency: z.string().nullable(), // 빈도수
  dayOfWeek: z.string().nullable(), // 요일
  startTime: z.string().nullable(), // 시작시간
  endTime: z.string().nullable(), // 종료시간
  interval: z.number().nullable(), // 간격(일)
  remarks: z.string().nullable(), // 비고
  synonymName: z.string().nullable(), // 동의어명 | 유사어
  imgUrl: z.string().nullable(), // 이미지 URL

  emergencyRoomWireLessTel: z.string().nullable(), // 병원 응급실 무선 핫라인
  emergencyRoomTel: z.string().nullable() // 병원 응급실 유선 핫라인
});

export const responseDiseaseAvailableSchema = z.array(diseaseAvailableSchema);

export type DiseaseAvailableSchema = z.infer<typeof diseaseAvailableSchema>;

export type ResponseDiseaseAvailableSchema = z.infer<
  typeof responseDiseaseAvailableSchema
>;
export type DiseaseAvailableCoreSchema = z.infer<
  typeof diseaseAvailableCoreSchema
>;
