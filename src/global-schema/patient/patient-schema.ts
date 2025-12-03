import { z } from 'zod';

/**
 * 기본 환자 정보 스키마
 *
 * @property {string} patientId - 환자의 고유 ID (필수)
 * @property {string | null} hospitalId - 병원 ID (nullable)
 * @property {string | null} hospitalName - 병원명 (nullable)
 * @property {string | null} registrationNumber - 환자등록번호 (nullable)
 * @property {string | null} admissionConfirmer - 입원 승인자(nullable)
 */
export const basePatientSchema = z.object({
  id: z.string().nullable(),
  hospitalId: z.string().nullable(),
  hospitalName: z.string().nullable(),
  registrationNumber: z.string().nullable(),
  admissionConfirmer: z.string().nullable(),
  active: z.boolean()
});

/**
 * 환자 기본 정보 스키마
 *
 * @property {string | null} patientName - 환자 이름
 * @property {string | null} patientAge - 환자 나이
 * @property {number | null} genderCodeId - 성별 코드 ID
 * @property {string | null} genderCodeNm - 성별 (남/여 등)
 */
export const patientInfoSchema = z.object({
  name: z.string().nullable(),
  age: z.string().nullable(),
  genderCodeId: z.number().nullable(),
  genderCodeNm: z.string().nullable()
});

/**
 * 진료과 스키마
 *
 * @property {string | null} departmentId - 진료과 ID
 * @property {string | null} departmentName - 진료과 이름
 * @property {string | null} departmentAbbr - 진료과 약어
 */
export const departmentSchema = z.object({
  departmentId: z.string().nullable(),
  departmentName: z.string().nullable(),
  departmentAbbr: z.string().nullable()
});

/**
 * 의뢰 스키마
 *
 * @property {number | null} referCodeId - 의뢰 코드
 * @property {string | null} referCodeName - 의뢰코드 이름
 */
export const referSchema = z.object({
  referCodeId: z.number().nullable(),
  referCodeName: z.string().nullable()
});

/**
 * 위치 스키마
 *
 * @property {number | null} locationCodeId - 위치 코드ID
 * @property {string | null} locationCodeName - 위치코드 명
 * @property {number | null} locationSeq - 위치 순서
 */
export const locationSchema = z.object({
  locationCodeId: z.number().nullable(),
  locationCodeName: z.string().nullable(),
  locationSeq: z.number().nullable()
});

/**
 * 의뢰자 스키마
 * @caution 자원 && 초진 | | 수용 && 초진 이면 예약환자 api로 바꾸기
 * @property {string | null} referrerId - 의뢰자 ID
 * @property {string | null} referrerDt - 의뢰 일시
 * @property {string | null} referrerName - 의뢰자 이름
 * @property {number | null} referrerCodeId - 의뢰자코드 ID
 * @property {string | null} referrerCodeName - 의뢰자코드 명
 * @property {string | null} referrerEtcName - 의뢰자 직접입력
 * @property {string | null} referralReason - 의뢰사유
 */
export const referrerSchema = z.object({
  referrerId: z.string().nullable(),
  referrerDt: z.string().nullable(),
  referrerName: z.string().nullable(),
  referrerCodeId: z.number().nullable(),
  referrerCodeName: z.string().nullable(),
  referrerEtcName: z.string().nullable(),
  referralReason: z.string().nullable(),
  referrerHospitalNm: z.string().nullable() // 의뢰자 병원명
});
/**
 * 전원 요청 및 이동 정보 스키마
 *
 * @property {number | null} isTransfer - 전원 요청 여부 (1 = 요청, 0 = 없음)
 * @property {string | null} expectedArrival - 예상 도착 시간
 * @property {string | null} acceptPnttm - 최초 수용 날짜
 */
export const transferSchema = z.object({
  isTransfer: z.number().nullable(), // 전원 요청 여부 (0 or 1)
  expectedArrival: z.string().nullable(), // 도착 예상 시간
  acceptPnttm: z.string().nullable() // 최초 수용 날짜
});

/**
 * 환자 상태 정보 스키마
 *
 * @property {string | null} symptoms - 증상
 * @property {string | null} diagnosis - 진단명
 * @property {string | null} vitalSigns - 활력징후
 * @property {boolean | null} isolationNeeded - 격리 여부
 */
export const patientStatusSchema = z.object({
  symptoms: z.string().nullable(), //증상
  diagnosis: z.string().nullable(), //진단명
  vitalSigns: z.string().nullable(), //활력징후
  isolationNeeded: z.boolean().nullable(), //격리여부
  isolationContact: z.boolean().nullable(), //접촉
  isolationDroplet: z.boolean().nullable(), //비말
  isolationCre: z.boolean().nullable(), //CRE
  isolationEtc: z.boolean().nullable() //기타
});

/**
 * 중증도 스키마
 *
 * @property {number | null} severityCodeId - 중증도 코드 ID
 * @property {string | null} severityCodeNm - 중증도
 */
export const serveritySchema = z.object({
  severityCodeId: z.number().nullable(),
  severityCodeNm: z.string().nullable()
});

/**
 * 소생술 스키마
 *
 * @property {boolean | null} revivalCpr - CPR 소생
 * @property {boolean | null} revivalEcmo - ECMO 소생
 * @property {boolean | null} revivalEtc - 기타 소생술
 * @property {string | null} cprStartPnttm - CPR 시작 시간
 * @property {string | null} cprEndPnttm - CPR 종료 시간
 */
export const revivalSchema = z.object({
  revivalCpr: z.boolean().nullable(), // CPR 소생
  revivalEcmo: z.boolean().nullable(), // ECMO 소생
  revivalEtc: z.boolean().nullable(), // 기타 소생술
  cprStartPnttm: z.string().nullable(), // CPR 시작 시간
  cprEndPnttm: z.string().nullable() // CPR 종료 시간
});

/**
 * CC 스키마
 *
 * @property {string | null} cc - CC
 */
export const ccSchema = z.object({
  cc: z.string().nullable()
});

/**
 * 메모 스키마
 *
 * @property {string | null} memoCodeId - 메모코드 아이디
 * @property {string | null} memoCodeName - 메모코드 명
 * @property {string | null} memo - 메모
 */
export const memoSchema = z.object({
  memoCodeId: z.number().nullable(), //메모코드 아이디
  memoCodeName: z.string().nullable(), // 메모코드 명
  memo: z.string().nullable() // 메모
});

/**
 * 부착물 스키마
 *
 * @property {string[] | null} attachment - 부착물
 */
export const attechmentSchema = z.object({
  attachment: z.array(z.string()).nullable()
});

/**
 * 비고 스키마
 *
 * @property {string | null} transferNote - 인계 사항
 * @property {string | null} specialNotes - 특이사항
 * @property {string | null} referenceInfo - 참고사항
 * @property {string | null} forwardingInfo - 전달 사항
 */
export const noteSchema = z.object({
  transferNote: z.string().nullable(), // 인계 사항
  specialNotes: z.string().nullable(), // 특이사항
  referenceInfo: z.string().nullable(), //참고사항
  forwardingInfo: z.string().nullable() // 전달 사항
});

/**
 * 의식상태 스키마
 *
 * @property {number | null} consciousnessCodeId - 의식상태코드 ID
 * @property {string | null} consciousnessCodeNm - 의식상태
 */
export const consciousnessSchema = z.object({
  consciousnessCodeId: z.number().nullable(), // 의식상태코드 ID
  consciousnessCodeNm: z.string().nullable() // 의식상태
});

/**
 * 방문 스키마
 * @property {number | null} visitCodeId - 방문코드 ID
 * @property {string | null} visitCodeNm - 방문코드 명
 */
export const visitSchema = z.object({
  visitCodeId: z.number().nullable(),
  visitCodeNm: z.string().nullable()
});
export const editableSchema = z.object({
  editable: z.boolean()
});

/**
 * 전원환자 스키마
 * @property {string | null} transferRequestId - 전원환자 ID
 * @property {number | null} transferRequestStatusCodeId - 전원환자 상태 코드 ID
 * @property {string | null} transferRequestStatusCodeName - 전원환자 상태 코드 명
 * @property {number | null} transferResponseStatusCodeId - 전원환자 응답 상태 코드 ID
 * @property {string | null} transferResponseStatusCodeName - 전원환자 응답 상태 코드 명
 */

export const transferPatientSchema = z.object({
  transferRequestId: z.string().nullable(),
  transferRequestStatusCodeId: z.number().nullable(),
  transferRequestStatusCodeName: z.string().nullable(),
  transferResponseStatusCodeId: z.number().nullable(),
  transferResponseStatusCodeName: z.string().nullable(),
  transferConfirmHospitalId: z.string().nullable(),
  transferConfirmHospitalName: z.string().nullable(),
  transferPatientId: z.string().nullable()
});
