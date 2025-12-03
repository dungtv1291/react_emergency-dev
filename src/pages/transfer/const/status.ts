export const TRANSFER_STATUS_COLUMN_MAP = {
  // 전원요청 내역 테이블 컬럼 Incoming Table
  INCOMING_TABLE_COLUMN: {
    //전원응답상태
    responseStatusEnumName: {
      논의중: '논의중',
      보류: '보류',
      거절: '거절',
      수용가능: '수용가능'
    },
    //전원요청상태
    requestStatusEnumName: {
      확정: '확정',
      취소: '취소',
      모두거절: '모두거절'
    }
  },
  // 전원요청 내역 테이블 컬럼 Request Table
  REQUEST_TABLE_COLUMN: {
    //전원요청상태
    requestStatusEnumName: {
      모두거절: '모두거절',
      확정가능: '확정가능',
      답변대기: '답변대기',
      취소: '취소',
      확정: '확정'
    }
  }
};
// COM009   ACCEPTABLE   수용가능   수용가능
// COM009   DISCUSSION   논의중   논의중
// COM009   ON_HOLD   보류   보류
// COM009   REJECTED   거절   거절

// COM010   CONFIRMED    확정   확정
// COM010   NO_RESPONSE   답변대기   답변대기
// COM010   CANCELLED   취소   취소
// COM010   REJECT   모두거절   모두거절
// COM010   CONFIRMED_AVAILABLE   확정가능   확정가능

/**
 * hospitalTypeCodeId : 46 =  권역응급의료센터
 * hospitalTypeCodeId : 47 = 지역응급의료기관
 * hospitalTypeCodeId : 48 = 지역응급의료센터
 * hospitalTypeCodeId : 81 = 응급의료시설
 * hospitalTypeCodeId : 45 = 권역외상센터
 * @description 전송 가능한 병원 카테고리
 */

export enum TRANSFER_AVAILABLLE_HOSPITAL_CATEGORY {
  REGIONAL_EMERGENCY_MEDICAL_CENTER = 46,
  REGIONAL_EMERGENCY_MEDICAL_INSTITUTION = 47,
  LOCAL_EMERGENCY_MEDICAL_INSTITUTION = 48,
  REGIONAL_TRAUMATIC_MEDICAL_CENTER = 45,
  EMERGENCY_MEDICAL_FACILITY = 81
}
