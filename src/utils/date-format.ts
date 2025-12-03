/**
 * 날짜 시간 문자열을 yyyy-MM-dd AM/PM hh:mm 형식으로 변환합니다.
 * 예: "2025-03-13 23:38:48" -> "2025-03-13 PM 11:38"
 * @param dateTimeString - 변환할 날짜 시간 문자열 (yyyy-MM-dd HH:mm:ss 형식)
 * @returns 변환된 날짜 시간 문자열
 */
export const formatDateTimeInTransferDataTable = (
  dateTimeString: string | null
): string => {
  if (!dateTimeString) return '';

  try {
    const date = new Date(dateTimeString);
    if (isNaN(date.getTime())) return dateTimeString;

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    let hours = date.getHours();
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';

    // 12시간제로 변환
    hours = hours % 12;
    hours = hours ? hours : 12; // 0시는 12시로 표시
    const formattedHours = String(hours).padStart(2, '0');

    return `${year}/${month}/${day}\n${ampm} ${formattedHours}:${minutes}`;
  } catch (error) {
    console.error('날짜 형식 변환 중 오류 발생:', error);
    return dateTimeString;
  }
};

/**
 *
 * @param timestamp
 * @returns 'YYYY-MM-DD' 형식의 날짜 문자열
 */
export function formatDateYMD(timestamp: number = Date.now()): string {
  const date = new Date(timestamp);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0'); // 월은 0부터 시작하므로 +1
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 *
 * @param timestamp
 * @returns 'HH:MM:SS' 형식의 시간 문자열
 */
export function formatDateHMS(timestamp: number = Date.now()): string {
  const date = new Date(timestamp);
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');
  return `${hours}:${minutes}:${seconds}`;
}

/**
 * 날짜 시간을 24시간 형식으로 변환합니다.
 * @param dateTimeInput - 변환할 날짜 시간 (Date 객체, timestamp, 또는 날짜 문자열)
 * @returns 'HH:MM' 형식의 24시간 시간 문자열
 */
export function formatDateTime24H(
  dateTimeInput: Date | number | string = Date.now()
): string {
  try {
    const date = new Date(dateTimeInput);
    if (isNaN(date.getTime())) {
      console.error('유효하지 않은 날짜 형식:', dateTimeInput);
      return '';
    }

    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');

    return `${hours}:${minutes}`;
  } catch (error) {
    console.error('날짜 형식 변환 중 오류 발생:', error);
    return '';
  }
}

/**
 * 날짜 시간을 MM-DD HH:MM 형식으로 변환합니다.
 * @param dateTimeInput - 변환할 날짜 시간 (Date 객체, timestamp, 또는 날짜 문자열)
 * @returns 'MM-DD HH:MM' 형식의 날짜 시간 문자열
 */
export function formatDateTimeMDHM(
  dateTimeInput: Date | number | string = Date.now()
): string {
  try {
    const date = new Date(dateTimeInput);
    if (isNaN(date.getTime())) {
      console.error('유효하지 않은 날짜 형식:', dateTimeInput);
      return '';
    }

    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');

    return `${month}-${day} ${hours}:${minutes}`;
  } catch (error) {
    console.error('날짜 형식 변환 중 오류 발생:', error);
    return '';
  }
}

/**
 * 날짜 시간을 YYYY/MM/DD HH:MM 형식으로 변환합니다.
 * @param dateTimeInput - 변환할 날짜 시간 (Date 객체, timestamp, 또는 날짜 문자열)
 * @returns 'YYYY/MM/DD HH:MM' 형식의 날짜 시간 문자열 (예: "2025/06/12 14:22")
 */
export function formatDateTimeYMDHM(
  dateTimeInput: Date | number | string = Date.now()
): string {
  try {
    const date = new Date(dateTimeInput);
    if (isNaN(date.getTime())) {
      console.error('유효하지 않은 날짜 형식:', dateTimeInput);
      return '';
    }

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');

    return `${year}/${month}/${day} ${hours}:${minutes}`;
  } catch (error) {
    console.error('날짜 형식 변환 중 오류 발생:', error);
    return '';
  }
}

/**
 * Format date with timezone support
 * @param timestamp - timestamp to format
 * @param timezone - timezone string (e.g., 'Asia/Seoul', 'UTC', 'America/New_York')
 * @returns 'YYYY-MM-DD' 형식의 날짜 문자열
 */
export function formatDateYMDWithTimezone(
  timestamp: number = Date.now(),
  timezone: string = 'Asia/Seoul'
): string {
  try {
    const date = new Date(timestamp);
    const options: Intl.DateTimeFormatOptions = {
      timeZone: timezone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    };

    const formatted = new Intl.DateTimeFormat('en-CA', options).format(date);
    return formatted; // Returns 'YYYY-MM-DD' format
  } catch (error) {
    console.error('Timezone date formatting error:', error);
    // Fallback to original function
    return formatDateYMD(timestamp);
  }
}

/**
 * Format time with timezone support
 * @param timestamp - timestamp to format
 * @param timezone - timezone string (e.g., 'Asia/Seoul', 'UTC', 'America/New_York')
 * @returns 'HH:MM:SS' 형식의 시간 문자열
 */
export function formatDateHMSWithTimezone(
  timestamp: number = Date.now(),
  timezone: string = 'Asia/Seoul'
): string {
  try {
    const date = new Date(timestamp);
    const options: Intl.DateTimeFormatOptions = {
      timeZone: timezone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    };

    const formatted = new Intl.DateTimeFormat('en-GB', options).format(date);
    return formatted; // Returns 'HH:MM:SS' format
  } catch (error) {
    console.error('Timezone time formatting error:', error);
    // Fallback to original function
    return formatDateHMS(timestamp);
  }
}

/**
 * Format time with timezone support
 * @param timestamp - timestamp to format
 * @param timezone - timezone string (e.g., 'Asia/Seoul', 'UTC', 'America/New_York')
 * @returns 'HH:MM:SS' 형식의 시간 문자열
 */
export function formatDateYMDHMSWithTimezone(
  timestamp: number = Date.now(),
  timezone: string = 'Asia/Seoul'
): string {
  try {
    const date = new Date(timestamp);
    const options: Intl.DateTimeFormatOptions = {
      timeZone: timezone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    };

    const formatted = new Intl.DateTimeFormat('en-GB', options).format(date);

    const [datePart, timePart] = formatted.split(', ');
    const [day, month, year] = datePart.split('/');
    return `${year}-${month}-${day} ${timePart}`;
  } catch (error) {
    console.error('Timezone time formatting error:', error);
    // Fallback to original function
    return formatDateTimeYMDHM(timestamp);
  }
}
