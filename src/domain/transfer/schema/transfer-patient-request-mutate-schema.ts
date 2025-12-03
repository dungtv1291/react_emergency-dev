import { REPLACE_EMPTY } from '@/domain/patient/schema/patient-input-field-schema';
import { z } from 'zod';

/**
 * 전원 요청 관련 모든 API 엔드포인트에 대한 스키마 모음
 *
 * 각 API 엔드포인트마다 필요한 파라미터가 다르므로
 * 하나의 객체로 묶어서 관리합니다.
 *
 * @example
 * // 사용 예시
 * import { TransferRequestSchemas } from '../path/to/schema';
 *
 * // 스키마 사용
 * const requestSchema = TransferRequestSchemas.request;
 * const data = { transferPatientId: "123", confirmHospitalId: "456", cancelStatus: false };
 * const validated = requestSchema.parse(data);
 */
export const transferRequestMutateSchemas = {
  transferPatient: z.object({
    hospitalList: z.array(z.string()),
    patientInfo: z.object({
      referrerDt: z.string(),
      patientId: z.string().optional(),
      name: z.string().nullable().default(null),
      age: z.string().nullable().default(null),
      genderCodeId: z.number().nullable().default(null),
      symptoms: z.string().nullable().default(null),
      referralReason: z.string().nonempty(),
      diagnosis: z.string().nullable().default(null),
      departmentId: z.string(),
      vitalSigns: z.string(),
      severityCodeId: z.number().nullable().default(null),
      isolationNeeded: z.boolean().default(false),
      isolationContact: z.boolean().default(false),
      isolationDroplet: z.boolean().default(false),
      isolationCre: z.boolean().default(false),
      isolationEtc: z.boolean().default(false),
      consciousnessCodeId: z.number().nullable().default(null),
      transferType: z.enum(['EMERGENCY', 'GENERAL']).nullable().optional()
    })
  }),
  /**
   * 전원 요청 생성 API
   * @endpoint api/v2/transfer/request
   * @param transferPatientId 전원 환자 ID
   * @param confirmHospitalId 확정 병원 ID
   * @param cancelStatus 취소 상태 (false: 요청, true: 취소)
   */
  request: z.object({
    transferPatientId: z.string(),
    confirmHospitalId: z.string().optional(),
    cancelStatus: z.boolean()
  }),

  /**
   * 병원별 전원 요청 API
   * @endpoint api/v2/transfer/request/hospital
   * @param transferPatientId 전원 환자 ID
   * @param confirmHospitalId 확정 병원 ID
   */
  requestHospital: z.object({
    transferPatientId: z.string(),
    confirmHospitalId: z.string()
  }),

  /**
   * 수신된 전원 요청 처리 API
   * @endpoint api/v2/transfer/request/incoming
   * @param transferManagerId 전원 관리자 ID
   * @param acceptanceResponseCodeId 수락/거부 응답 코드 ID (정수)
   */
  requestIncoming: z.object({
    transferManagerId: z.string(),
    acceptanceResponseCodeId: z.preprocess((val) => {
      if (typeof val === 'string') {
        if (val.trim() === '' || val === REPLACE_EMPTY.REPLACE_VALUE) {
          return null;
        }
        const parsed = parseInt(val, 10);
        return isNaN(parsed) ? val : parsed;
      }
      return val;
    }, z.number().int().nullable().default(null))
  }),

  /**
   * 전원 요청 상태 변경 API
   * @endpoint api/v2/transfer/request/status
   * @param transferPatientId 전원 환자 ID
   * @param cancelStatus 취소 상태 (false: 취소안함, true: 취소)
   */
  requestStatus: z.object({
    transferPatientId: z.string(),
    cancelStatus: z.boolean()
  })
};

/**
 * 전원 요청 관련 모든 타입 정의
 * TransferRequestSchemas에서 정의된 스키마의 타입을 추출합니다.
 *
 * @example
 * // 타입 사용 예시
 * import { TransferRequestTypes } from '../path/to/schema';
 *
 * const requestData: TransferRequestTypes.request = {
 *   transferPatientId: "123",
 *   confirmHospitalId: "456",
 *   cancelStatus: false
 * };
 */
export type TransferRequestMutateSchemas = {
  transferPatient: z.infer<typeof transferRequestMutateSchemas.transferPatient>;
  request: z.infer<typeof transferRequestMutateSchemas.request>;
  requestHospital: z.infer<typeof transferRequestMutateSchemas.requestHospital>;
  requestIncoming: z.infer<typeof transferRequestMutateSchemas.requestIncoming>;
  requestStatus: z.infer<typeof transferRequestMutateSchemas.requestStatus>;
};
