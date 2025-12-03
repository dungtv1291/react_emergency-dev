import { ChatMessage } from '../schema/chat-message-schema';

/**
 * 채팅방 목록을 최신 메시지 기준으로 정렬하는 유틸리티 함수
 *
 * @param a 비교할 첫 번째 객체
 * @param b 비교할 두 번째 객체
 * @param dateField 비교할 날짜 필드명 (기본값: 'lastMessageAt')
 * @returns 정렬 결과 (음수: a가 앞, 양수: b가 앞)
 */
export const sortByDateDesc = <T extends Record<string, any>>(
  a: T,
  b: T,
  dateField: keyof T = 'lastMessageAt' as keyof T
): number => {
  const fallbackField = 'createdAt' as keyof T;
  const getValidDate = (item: T): string | undefined =>
    item[dateField] || item[fallbackField];

  const dateA = getValidDate(a);
  const dateB = getValidDate(b);

  // null 체크 - null은 가장 오래된 메시지로 처리
  if (!dateA && !dateB) return 0;
  if (!dateA) return 1; // a가 null이면 뒤로
  if (!dateB) return -1; // b가 null이면 뒤로

  // 두 날짜 모두 있으면 Date 객체로 변환하여 비교
  const timestampA = new Date(dateA).getTime();
  const timestampB = new Date(dateB).getTime();

  // 내림차순 정렬 (최신 메시지가 위로)
  return timestampB - timestampA;
};

/**
 * 채팅방 목록을 최신 메시지 기준으로 정렬
 *
 * @param rooms 정렬할 객체 배열
 * @param dateField 정렬 기준 날짜 필드 (기본값: 'lastMessageAt')
 * @returns 정렬된 배열
 */
export const sortRoomsByLatestMessage = <T extends Record<string, any>>(
  rooms: T[],
  dateField: keyof T = 'lastMessageAt' as keyof T
): T[] => {
  return [...rooms].sort((a, b) => sortByDateDesc(a, b, dateField));
};
/**
 * createdAt 문자열 기준으로 메시지를 정렬하는 함수
 * YY MM HH:SS 형식의 날짜 문자열을 고려하여 정렬
 */
export const sortMessagesByCreatedAt = (
  messages: ChatMessage[]
): ChatMessage[] => {
  return [...messages].sort((a, b) => {
    // createdAt이 없는 경우 처리
    if (!a.createdAt) return -1;
    if (!b.createdAt) return 1;

    try {
      // "YY MM HH:SS" 형식 문자열 비교
      // 단순 문자열 비교로도 정렬 가능하지만,
      // 형식이 일관되지 않을 수 있으므로 추가 처리
      const dateA = a.createdAt;
      const dateB = b.createdAt;

      // 날짜 형식이 일관되게 YY MM HH:SS 형식이라면
      // 단순 문자열 비교로도 정렬 가능 (사전식 정렬)
      return dateA.localeCompare(dateB);

      // 만약 더 복잡한 날짜 파싱이 필요하다면 아래 주석을 해제하고 사용
      // const [yearA, monthA, dayTimeA] = dateA.split(' ');
      // const [yearB, monthB, dayTimeB] = dateB.split(' ');
      //
      // 여기서 추가 파싱 및 비교 로직 구현
    } catch (error) {
      // 파싱 오류 시 안전하게 문자열 비교
      console.error('날짜 정렬 중 오류 발생:', error);
      return a.createdAt.localeCompare(b.createdAt);
    }
  });
};
