// roomName에서 날짜시간과 환자정보 분리
export const parseRoomName = (name: string) => {
  // YYYY/MM/DD HH:MM-환자이름 형식 파싱
  const match = name.match(/^(\d{4}\/\d{2}\/\d{2} \d{2}:\d{2})-(.+)$/);
  if (match) {
    return {
      dateTime: match[1],
      patientInfo: match[2]
    };
  }
  return {
    dateTime: '',
    patientInfo: name
  };
};
