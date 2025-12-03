export type PatientInputFieldId =
  | 'CREATED'
  | 'DELETED'
  | 'REFERRER'
  | 'NAME'
  | 'AGE'
  | 'GENDER_CODE_ID'
  | 'REGISTRATION_NUMBER'
  | 'VISIT_CODE_ID'
  | 'ADMISSION_CONFIRMER'
  | 'SYMPTOMS'
  | 'REFERRAL_REASON'
  | 'DIAGNOSIS'
  | 'VITAL_SIGNS'
  | 'SEVERITY_CODE_ID'
  | 'CONSCIOUSNESS_CODE_ID'
  | 'REFERENCE_INFO'
  | 'FORWARDING_INFO'
  | 'BED_ID'
  | 'ISOLATION_NEEDED'
  | 'EXPECTED_ARRIVAL'
  | 'MEMO'
  | 'SPECIAL_NOTES'
  | 'CC'
  | 'DEPARTMENT_ABBR'
  | 'TRANSFER_NOTE'
  | 'DEPARTMENT_ID'
  | 'REFER_CODE_ID'
  | 'LOCATION_CODE_ID'
  | 'REVIVAL'
  | 'ATTACHMENT'
  | 'TRANSFER_REQUEST'
  | 'TRANSFER_RESPONSE';

enum STATUS {
  DONE = 'DONE',
  EDIT = 'EDIT'
}
// 필드 상태에 updater_id를 포함하도록 타입 정의 가정
export type FieldStatus = {
  status: STATUS.DONE | STATUS.EDIT; // 예: STATUS.EDIT 또는 STATUS.DONE
  updater_id: string | null; // 업데이트한 사용자의 ID (선택적)
  updater_name: string | null;
};
export interface GlobalRealtimeUpdateEventPatientStore {
  fields: Map<string, Map<PatientInputFieldId, FieldStatus>>;
  currentUser: string;
  hospitalId: string | null;
  updaterName: string | null;
}
export interface SetGlobalRealtimeUpdateEventPatientStore {
  patientId: string;
  input_field_id: PatientInputFieldId;
  status: STATUS.DONE | STATUS.EDIT;
  updater_id: string | null;
  updater_name: string | null;
}
/**
 *
 * @todo 추가
 * LOCATION_CODE_ID
 * REFER_CODE_ID
 */
