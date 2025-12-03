import { RESERVED_PATIENT_CODINTION } from '../const/constant';

/**
 * 
 * referCodeId: '6'; // 자원
locationCodeId: '9'; // 초진 or null or ''

referCodeId: '4'; //수용
loactionCodeId: '9'; // 초진 or null or ''
 * @todo
 * @description 자원 초진 || 수용 초진 이면 예약환자로 처리
 * @param locationCodeId
 * @param referCodeId
 * @returns
 */
export function isReferPatientCodeId(
  locationCodeId: number | null,
  referCodeId: number | null
) {
  // locationCodeId가 null또는 RESERVED_PATIENT_CODINTION.INITIAL_VISIT  이고  referCodeId가 RESERVED_PATIENT_CODINTION.ADMISSION 또는 RESERVED_PATIENT_CODINTION.RESOURCE 이면 예약환자로 처리
  return (
    ((locationCodeId === RESERVED_PATIENT_CODINTION.INITIAL_VISIT ||
      !locationCodeId) &&
      referCodeId === RESERVED_PATIENT_CODINTION.ADMISSION) ||
    ((locationCodeId === RESERVED_PATIENT_CODINTION.INITIAL_VISIT ||
      !locationCodeId) &&
      referCodeId === RESERVED_PATIENT_CODINTION.RESOURCE)
  );
}
