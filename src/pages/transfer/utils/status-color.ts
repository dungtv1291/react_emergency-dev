/**
 * 함수명 : getTransferRequestDataTableRequestStatusColor
 * get + 어떤 테이블의 어떤 컬럼의 조건부 color 혹은 css 클래스 반환
 *
 *
 *
 *
 *
 *
 */

/**
 * Request Transfer DataTable 요청 상태에 따른 텍스트 색상 스타일을 반환하는 함수
 * @param status 요청 상태 이름
 * @returns 텍스트 색상과 굵기를 포함한 클래스 문자열
 */
export const getTransferRequestDataTableRequestStatusColor = (
  status: string | null
): string => {
  if (!status) return '';

  switch (status) {
    case '확정':
      return 'text-[#58B100]';
    case '확정가능':
      return 'text-[#419EFF]';
    case '답변대기':
      return 'text-[#A574FF]';
    case '취소':
      return 'dark:text-[#F7F7F7]';
    case '거절':
      return 'text-[#FF889B]';

    default:
      return '';
  }
};
export const getTransferRequestDataTableSubRowResponseStatusColor = (
  status: string | null
) => {
  switch (status) {
    case '논의중':
      return 'text-[#FFC84D] bg-[#FFC84D]';
    case '보류':
      return 'text-[#A574FF] bg-[#A574FF]';
    case '거절':
      return 'text-[#FF889B] bg-[#FF889B]';
    case '수용가능':
      return 'text-[#419EFF] bg-[#419EFF]';
    default: // status가 null일 경우 -> '무응답'에 대한 컬러
      return 'text-[#FFC84D] bg-[#FFC84D]';
  }
};

/**
 * Incoming Transfer DataTable 요청 상태에 따른 텍스트 색상 스타일을 반환하는 함수
 * @param status 요청 상태 이름
 * @returns 텍스트 색상과 굵기를 포함한 클래스 문자열
 */
export const getTransferIncomingDataTableRequestStatusColor = (
  status: string | null
) => {
  switch (status) {
    case '수용가능':
      return 'text-[#58B100]';
    case '논의중':
      return 'text-[#419EFF]';
    case '보류':
      return 'text-[#A574FF]';
    case '거절':
      return 'text-[#FF889B]';
    case '무응답':
      return 'text-[#FFC84D]';
    // case '확정':
    //   return 'text-[#58B100] font-medium';
    // case '취소':
    //   return 'dark:text-[#F7F7F7]';
    default: // status가 null일  -> 아무것도 컬럼에 안보여줘두 됨 ,경우 빈 문자열 반환
      return '';
  }
};

/**
 * Incoming Transfer DataTable 응답 상태에 따른 텍스트 색상 스타일을 반환하는 함수
 * @param status 응답 상태 이름
 * @returns 텍스트 색상과 굵기를 포함한 클래스 문자열
 */
export const getTransferIncomingDataTableResponseStatusColor = (
  status: string | null
) => {
  switch (status) {
    case '논의중':
      return 'text-[#419EFF]';
    case '보류':
      return 'text-[#A574FF]';
    case '거절':
      return 'text-[#FF889B]';
    case '수용가능':
      return 'text-[#58B100]';

    default: // status가 null일 경우 -> '무응답'에 대한 컬러
      return 'text-[#FFC84D]';
  }
};
