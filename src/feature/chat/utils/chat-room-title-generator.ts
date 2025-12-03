import { ChatMember } from '../schema/chat-member-schema';

interface UserInfo {
  hospitalId?: string | null;
  prmdId?: string | null;
}

/**
 * 전원 채팅방 제목을 생성하는 함수
 * @param roomName 기존 방 이름 (YYYY/MM/DD HH:MM-환자이름)
 * @param members 채팅방 멤버 목록
 * @param userInfo 현재 사용자 정보
 * @returns 생성된 방 제목
 */
export const generateChatRoomTitle = (
  roomName: string,
  members: ChatMember[],
  userInfo: UserInfo | null
): string => {
  if (!members?.length || !userInfo) {
    return roomName;
  }

  // roomName에서 HH:MM-환자이름 부분만 추출
  const extractTimeAndPatientName = (fullRoomName: string): string => {
    // YYYY/MM/DD HH:MM-환자이름 형식에서 MM/DD HH:MM-환자이름만 추출
    const match = fullRoomName.match(/\d{2}\/\d{2} \d{2}:\d{2}-.+$/);
    return match ? match[0] : fullRoomName;
  };

  const timeAndPatientName = extractTimeAndPatientName(roomName);

  // 현재 사용자와 다른 소속의 멤버들 필터링
  const filteredMembers = members.filter((member) => {
    // 사용자가 병원관계자인 경우
    if (userInfo.hospitalId) {
      return !(member.hospitalId && member.hospitalId === userInfo.hospitalId);
    }

    // 사용자가 구급대원인 경우
    if (userInfo.prmdId) {
      return !(member.prmdId && member.prmdId === userInfo.prmdId);
    }

    // userInfo에 hospitalId나 prmdId가 없는 경우 모든 멤버 포함
    return true;
  });

  // hospitalNm과 prmdNm 수집
  const hospitalNames = new Set<string>();
  const prmdNames = new Set<string>();

  filteredMembers.forEach((member) => {
    if (member.hospitalNm) {
      // hospitalNm은 앞 4글자만
      const truncatedHospitalNm = member.hospitalNm.substring(0, 4);
      hospitalNames.add(truncatedHospitalNm);
    }

    if (member.prmdNm) {
      // prmdNm은 앞 2글자만
      const truncatedPrmdNm = member.prmdNm.substring(0, 2);
      prmdNames.add(truncatedPrmdNm);
    }
  });

  // 수집된 이름들을 배열로 변환
  const hospitalNamesArray = Array.from(hospitalNames);
  const prmdNamesArray = Array.from(prmdNames);

  // 방 제목에 추가할 문자열 구성
  const additionalTitles: string[] = [];

  if (hospitalNamesArray.length > 0) {
    additionalTitles.push(...hospitalNamesArray);
  }

  if (prmdNamesArray.length > 0) {
    additionalTitles.push(...prmdNamesArray);
  }

  // 기존 roomName에 추가 정보 결합
  if (additionalTitles.length > 0) {
    return `${additionalTitles.join(', ')} ${timeAndPatientName}`;
  }

  return timeAndPatientName;
};
