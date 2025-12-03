//@todo 전체 주석 되게끔하기
/**
 * @description
 * queryString을 통한 기본 API는 '?'를 생략합니다.
 * url마지막에 '/'를 붙이지 않습니다.
 * @example
 * ```ts
 * // bad
 * const url = `${ADMIN_PATIENT_API_URL}/`;
 * const url = `${ADMIN_PATIENT_API_URL}?searchKeyword=`;
 * ```
 */
// base url
export const DEFAULT_SERVER_URL = import.meta.env.VITE_BASE_API_URL;
export const AUTH_SERVER_URL = import.meta.env.VITE_AUTH_API_URL;
// SMS domain url
export const SMS_SERVER_URL = `${DEFAULT_SERVER_URL}/cop/sms`;

// signup base url
export const SIGNUP_SERVER_URL = `${DEFAULT_SERVER_URL}/uss/umt/mber`;

// Patient domain base url
export const PATIENT_API_URL = `${DEFAULT_SERVER_URL}/v2/patient`;

// Bed domain base url
export const BED_API_URL = `${DEFAULT_SERVER_URL}/v2/bed`;

// Resource domain base url
export const RESOURECE_API_URL = `${DEFAULT_SERVER_URL}/v2/resource`;

// Resource Temp base url
export const RESOURECE_TEMP_API_URL = `${DEFAULT_SERVER_URL}/resource`;

// Hospital domain base url
export const HOSPITAL_API_URL = `${DEFAULT_SERVER_URL}/v2/hospital`;

// Menu domain base url
export const MENU_API_URL = `${DEFAULT_SERVER_URL}/menu`;

// 전원 요청 관리 API
export const TRANSFER_API_URL = `${DEFAULT_SERVER_URL}/v2/transfer`;

// 채팅 API
export const CHAT_API_URL = `${DEFAULT_SERVER_URL}/v2/chat`;

// 사례 관리 API
export const CASE_API_URL = `${DEFAULT_SERVER_URL}/v2/case`;

// Emergency domain base url
export const EMERGENCY_API_URL = `${DEFAULT_SERVER_URL}/v2/emergency`;

// Membership domain base url
export const MEMBERSHIP_API_URL = `${DEFAULT_SERVER_URL}/v2/uss/umt/mber/admin`;

/**
 * @description
 * 환자 관리 페이지 base url
 * @example
 * ```ts
 * // bad
 * const url = `${ADMIN_PATIENT_API_URL}/`;
 * const url = `${ADMIN_PATIENT_API_URL}?searchKeyword=`;
 */
export const ADMIN_PATIENT_API_URL = `${DEFAULT_SERVER_URL}/v2/patient`;
export const ADMIN_PATIENT_COUNT_API_URL = `${DEFAULT_SERVER_URL}/v2/patient/count`;
export const ADMIN_PATIENT_LOG_API_URL = `${DEFAULT_SERVER_URL}/v2/patient/log`;
