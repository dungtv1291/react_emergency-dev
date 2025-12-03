import { z } from 'zod';

/**
 * 공통 전역 병원 리스트 스키마
 *
 * @property {string} hospitalId - 병원 ID
 * @property {number} hospitalTypeCodeId - 병원 타입 코드 ID
 * @property {string} hospitalTypeCodeName - 병원 타입 코드명
 * @property {string} hospitalName - 병원 이름
 * @property {string} hospitalAddr - 병원 주소
 * @property {string} hospitalTel - 병원 전화번호
 * @property {string} hospitalLat - 병원 위도
 * @property {string} hospitalLng - 병원 경도
 */
export const globalHospitalListSchema = z.object({
  hospitalId: z.string(),
  hospitalTypeCodeId: z.number(),
  hospitalTypeCodeName: z.string(),
  hospitalName: z.string(),
  hospitalAddr: z.string(),
  hospitalTel: z.string(),
  hospitalLat: z.string(),
  hospitalLng: z.string()
});

/**
 * 공통 전역 병원 리스트 응답 스키마
 * @property {string} hospitalId - 본원병원 ID
 * @property {GlobalHospitalListSchema[]} emergencyHospitalList - 응급실 병원 리스트
 */
export const responseGlobalHospitalListSchema = z.object({
  hospitalId: z.string(),
  emergencyHospitalList: z.array(globalHospitalListSchema)
});

export type GlobalHospitalListSchema = z.infer<typeof globalHospitalListSchema>;

export type ResponseGlobalHospitalListSchema = z.infer<
  typeof responseGlobalHospitalListSchema
>;
