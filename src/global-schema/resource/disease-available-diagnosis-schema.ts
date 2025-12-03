import { z } from 'zod';

/**
 * @description
 * 질환별 자원
 *
 * @property {string} templateId - 템플릿 아이디
 * @property {string} hospitalId - 병원 아이디
 * @property {string} resourceDiseaseId - 병원별 가용자원 아이디
 * @property {string} hospitalName - 병원이름
 * @property {string} hospitalTypeCodeId - 병원분류코드 ID
 * @property {string} hospitalTypeCodeName - 병원분류코드 이름
 * @property {string} emergencyRoomTel - 병원 응급실 유선 핫라인
 * @property {string} emergencyRoomWireLessTel - 병원 응급실 무선 핫라인
 * @property {string} department - 진료과
 * @property {string} diagnosis - 진단명
 * @property {string} procedure - 시술명
 * @property {string} classification - 분류
 * @property {string} severity - 중증도
 * @property {string} availablePattern - 가용패턴
 * @property {string} frequency - 빈도수
 * @property {string} dayOfWeek - 요일(날짜)
 * @property {string} startTime - 시작시간
 * @property {string} endTime - 종료시간
 * @property {string} interval - 간격(일)
 * @property {string} remarks - 비고(기타)
 * @property {string} synonymName - 유사어 | 동의어명
 */
export const diseaseAvailableDiagnosisSchema = z.object({
  templateId: z.string(),
  hospitalId: z.string(),
  resourceDiseaseId: z.string(), // 병원별 가용자원 아이디
  hospitalName: z.string(), // 병원 이름
  hospitalTypeCodeId: z.string(), // 병원 분류코드 ID
  hospitalTypeCodeName: z.string(), // 병원 분류코드 이름
  emergencyRoomTel: z.string(), // 병원 응급실 유선 핫라인
  emergencyRoomWireLessTel: z.string(), // 병원 응급실 무선 핫라인
  department: z.string(), // 진료과
  diagnosis: z.string(), // 진단명
  procedure: z.string(), // 시술명
  classification: z.string(), // 분류
  severity: z.string(), // 중증도
  availablePattern: z.string(), // 가용패턴
  frequency: z.string(), // 빈도
  dayOfWeek: z.string(), // 요일
  startTime: z.string(), // 시작시간
  endTime: z.string(), // 종료시간
  interval: z.string(), // 간격(일)
  remarks: z.string(), // 비고
  synonymName: z.string() // 동의어명 | 유사어
});

/**
 *  * API 엔드포인트: 진단 가능한 질병 목록 조회
 *
 * @api {GET} /api/resource/disease/available/diagnosis
 * @description 특정 진료과(department) 및 진단명(diagnosis), 분류(classification)에 따라 진단 가능한 병원 목록을 조회하는 API입니다.
 *
 * @queryParam {string} department - 진료과
 * @queryParam {string} diagnosis - 진단명
 * @queryParam {string} classification - 분류
 *
 *
 * @returns {Array<Object>} 병원에서 가능한 진단 목록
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
export const responseDiseaseAvailableDiagnosisSchema = z.array(
  diseaseAvailableDiagnosisSchema
);

export type DiseaseAvailableDiagnosisSchema = z.infer<
  typeof diseaseAvailableDiagnosisSchema
>;

export type ResponseAvailableDiagnosisSchema = z.infer<
  typeof responseDiseaseAvailableDiagnosisSchema
>;
