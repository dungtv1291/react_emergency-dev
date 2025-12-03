export const isEmptyObject = (obj: Record<string, unknown>): boolean => {
  return Object.keys(obj).length === 0;
};

// HEX 색상을 RGB로 변환하는 함수
function hexToRgb(hex: string): number[] | null {
  // HEX 코드가 올바른 형식인지 확인
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (result) {
    return [
      parseInt(result[1], 16),
      parseInt(result[2], 16),
      parseInt(result[3], 16)
    ];
  }
  return null; // 잘못된 HEX일 경우 null 반환
}
/**
 *
 * @param color HEX 또는 RGB 색상 문자열
 * @returns 색상의 밝기
 */
export function isDarkColor(color: string): boolean {
  let rgb;
  // HEX 색상일 경우 RGB로 변환
  if (color.startsWith('#')) {
    rgb = hexToRgb(color);
  } else {
    // RGB 형식일 경우 직접 파싱
    const rgbMatch = color.match(/\d+/g);
    rgb = rgbMatch ? rgbMatch.map(Number) : [255, 255, 255];
  }

  if (!rgb) return false; // 변환 실패 시 기본값
  // 밝기 계산
  const brightness = (rgb[0] * 299 + rgb[1] * 587 + rgb[2] * 114) / 1000;
  return brightness < 128; // 어두운 색이면 true 반환
}
