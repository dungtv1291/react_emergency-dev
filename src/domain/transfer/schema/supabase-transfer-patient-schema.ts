import { z } from 'zod';

export const supabaseTransferSchema = z.object({
  transfer_request_id: z.string(),
  transfer_patient_id: z.string(),
  request_hospital_id: z.string(),
  response_hospital_id: z.string(),
  linked_patient_id: z.string(),
  updated_at: z.string().datetime(),
  is_read: z.boolean().optional(), // 전원 노티 읽음 여부
  transfer_type: z.string()
});
export type SupabaseTransferSchema = z.infer<typeof supabaseTransferSchema>;
/**
 * @description
 * 전원요청 등록 시,
 * supabase에 보내는 값의 컬럼
 * 전원요청 200 code시 응답 값에 따른 보내야 할 값
 * transfer_patient_id : patient.transferPatientId
 * request_hospital_id : patient.requestHospitalId // 요청 병원
 * response_hospital_id : hospitalResponses.map(res=> res.responseHospitalId)
 * linked_patient_id : hospitalResponses.map(res=> res.linkedPatientId)
 * request_status : TRANSFER_REQUEST_STATUS.REQUEST // 요청 상태
 *
 * response_status : TRANSFER_RESPONSE_STATUS.NO_RESPONSE // 응답 상태 <- 물어본 후  null 없게 처리
 */

/**
 * 
 * 
 * 
 * 
 * 
 * 
 * {
  "patient": {
    "id": "TRANSFER_0000000982",
    "transferPatientId": "TRANSFPT_00000000580",
    "patientId": "PATIENT_000000002770",
    "patientName": "박O미",
    "patientAge": "33",
    "patientGenderCodeId": 2,
    "patientGenderCodeName": "Ｆ",
    "diagnosis": "",
    "symptoms": "",
    "referralReason": "의뢰",
    "vitalSigns": "-----",
    "consciousnessCodeId": null,
    "consciousnessCodeName": null,
    "departmentId": "DEPART000",
    "departmentName": "",
    "severityCodeId": null,
    "severityCodeName": null,
    "isolationNeeded": false,
    "requestHospitalId": "HOSPITAL_0001",
    "requestHospitalName": "전남대학교병원",
    "requestHospitalTypeName": null,
    "requestStatusCodeId": 20,
    "requestStatusCodeName": "취소",
    "referrerDt": "2025-04-08 15:40:45",
    "confirmedHospitalId": null,
    "confirmedHospitalName": null,
    "confirmedDt": null,
    "firstRegisterDate": "2025-04-08 15:40:53"
  },
  "hospitalResponses": [
    {
      "id": "TRANSFER_0000000982",
      "linkedPatientId": "PATIENT_000000002800",
      "responseHospitalId": "HOSPITAL_0004",
      "responseHospitalName": "광주기독병원",
      "responseHospitalTypeCodeId": 47,
      "responseHospitalTypeCodeName": "지역응급의료기관",
      "responseStatusCodeId": null,
      "responseStatusCodeName": null
    }
  ]
}




 * @description
 * 전원요청 등록 시 전원 취소 요청이 발생 한 경우
 * supabase에 보내는 값의 컬럼
 * 전원
 * transfer_patient_id : patient.transferPatientId
 * request_hospital_id : patient.requestHospitalId // 요청 병원
 * response_hospital_id : hospitalResponses.map(res=> res.responseHospitalId)
 * linked_patient_id : hospitalResponses.map(res=> res.linkedPatientId)
 * request_status : TRANSFER_REQUEST_STATUS.CANCEL // 요청 상태 -> patient.requestStatusCodeId값이 20(number)
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 * 
 */
