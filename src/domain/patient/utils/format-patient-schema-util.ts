import { RefinementCtx } from 'zod';
import { REPLACE_EMPTY } from '../schema/patient-input-field-schema';

/**
 * vitalSigns 문자열을 파싱하여 주요 생체 신호 값을 반환합니다.
 * @param {string | undefined | null} vitalSigns - 생체 신호 문자열 (예: "120-80-72-16-98-36.5")
 * @returns {[string|null, string|null, string|null, string|null, string|null, string|null, string|null]}
 *          [sys, dia, heartRate, breathRate, oxygen, temperature, glucose] 배열
 */
export const transformInputVitalSigns = (vitalSigns: string | null) => {
  // vitalSigns가 없으면 기본값 "-------" 설정
  const vitalSignsParts = (vitalSigns || '-------').split('-');

  // 최대 7개까지만 사용하고, 부족하면 빈 문자열로 채움
  const paddedVitalSigns = vitalSignsParts
    .slice(0, 7)
    .map((part) => (part === '-' ? '' : part)) // '-'를 ''로 변환
    .concat(Array(Math.max(0, 7 - vitalSignsParts.length)).fill(''));

  // 구조 분해 할당으로 각 값 추출 (기본값은 빈 문자열)
  const [
    sys = '',
    dia = '',
    heartRate = '',
    breathRate = '',
    oxygen = '',
    temperature = '',
    glucose = ''
  ] = paddedVitalSigns;

  return { sys, dia, heartRate, breathRate, oxygen, temperature, glucose };
};

type InputVitalSignsType = {
  sys: string;
  dia: string;
  heartRate: string;
  breathRate: string;
  oxygen: string;
  temperature: string;
  glucose: string;
};
export const transformOutputVitalSigns = (
  vitalSigns: InputVitalSignsType,
  _: RefinementCtx
) => {
  return `${toValidString(vitalSigns.sys)}${toValidString(vitalSigns.dia)}${toValidString(vitalSigns.heartRate)}${toValidString(vitalSigns.breathRate)}${toValidString(vitalSigns.oxygen)}${toValidString(vitalSigns.temperature)}${toValidString(vitalSigns.glucose)}`;
};
/**
 *
 * @param value vitalSings convert
 * @returns
 */
export const toValidString = (value: string): string => {
  if (value === '') return '-'; // 빈 문자열이면 '-'
  const num = Number(value);
  return isNaN(num) ? '-' : `${value}-`; // 숫자가 아니면 '-', 아니면 원래 값
};

/**
 *
 * @param val codeId값을 컴포넌트에서 사용 할수 있는 값으로 변환
 * @returns
 */
export const transformToInputCodeId = (val: string | number | null) => {
  if (val === null) return undefined;
  if (typeof val === 'string' && val.trim() === '')
    return REPLACE_EMPTY.REPLACE_VALUE;
  return val.toString();
};

export const transformToInputText = (val: string | null) => {
  if (val === null) return undefined;
  return val;
};

export const transformToInputNumber = (val: number | null) => {
  if (val === null) return undefined;
  return val;
};

export const transformToOutputNumber = (val: number | undefined | null) => {
  if (val === undefined) return null;
  return val;
};

export const transformToOutputText = (val: string | undefined | null) => {
  if (val === undefined || !val) return null;
  return val;
};

/**
 *
 * @param value transformToInputCodeId 변환된 값
 * @param _
 * @returns
 */
export const transformToSubmitCodeId = (
  value: string | number | null | undefined,
  _: RefinementCtx
) => {
  if (!value) return null;
  if (typeof value === 'string') {
    if (value === REPLACE_EMPTY.REPLACE_VALUE) return null;
    return Number(value);
  }

  return value;
};

// referrerDt 변환 함수
export const splitReferrerDt = (
  referrerDt: string | null
): { date: string; time: string } => {
  const [date, time] = referrerDt?.split(' ') ?? ['', ''];
  return { date, time };
};
export const transformToOutputReferrerDt = (
  referrerDt: { date: string; time: string } | null
) => {
  if (!referrerDt) return null;
  return `${referrerDt.date} ${referrerDt.time}`;
};
/**
 *
 * @param info 환자 정보
 * @returns null일 때 Input에서 undefiend로 보이기 때문에 변환 해줌
 * @description transformToOutputPatientInfo 원상 복귀임
 * 세트다 transformToOutputPatientInfo 함께 사용해야함
 */
export const transformToInputPatientInfo = (info: {
  name: string | null;
  age: string | null;
  genderCodeNm: string | null;
}) => {
  return {
    name: info.name ?? undefined,
    age: info.age ?? undefined,
    genderCodeNm: info.genderCodeNm ?? undefined
  };
};

/**
 *
 * @param info 환자 정보 객체
 * @returns undefined을 null로 변환한 새로운 객체 반환
 * @description transformToOutputPatientInfo 원상 복귀임
 * 세트다 transformToInputPatientInfo 함께 사용해야함
 */
export const transformToOutputPatientInfo = (info: {
  name: string | null | undefined;
  age: string | null | undefined;
  genderCodeNm: string | null | undefined;
}) => {
  return {
    name: info.name ?? null,
    age: info.age ?? null,
    genderCodeNm:
      info.genderCodeNm && info.genderCodeNm.trim().length > 0
        ? info.genderCodeNm
        : null
  };
};

export const transformToInputReferrerName = ({
  referrerName,
  referrerEtcName
}: {
  referrerName: string | null;
  referrerEtcName: string | null;
}) => {
  const displayText =
    referrerName && referrerName.length > 0
      ? referrerName
      : referrerEtcName && referrerEtcName.length > 0
        ? referrerEtcName
        : '';
  return displayText;
};

/**
 *
 * @param val
 * @returns
 */
export const transformToInputBoolean = (val: boolean | null | undefined) => {
  if (val === null) return undefined;
  return val;
};

export const transformToOutputBoolean = (val: boolean | null | undefined) => {
  if (val === null) return false;
  return val;
};
