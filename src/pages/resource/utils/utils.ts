import { HOSPITAL_OPERATION_DATETIME } from '@/domain/const/constant';
import { ResourceTimeSchema } from '@/global-schema/resource/disease-detail-schema';
import { RequestPostAvailableFormSchema } from '@/pages/resource/schema/available-schedule-form-schema';

// 요일 변환을 위한 상수 정의
const DAY_MAPPING: Record<string, string> = {
  Sun: '일',
  Mon: '월',
  Tue: '화',
  Wed: '수',
  Thu: '목',
  Fri: '금',
  Sat: '토'
} as const;

const REVERSE_DAY_MAPPING = Object.entries(DAY_MAPPING).reduce(
  (acc, [eng, kor]) => ({ ...acc, [kor]: eng }),
  {} as Record<string, string>
);

/**
 * @param day : 'Sun' | 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | null
 * @returns '일요일' | '월요일' | '화요일' | '수요일' | '목요일' | '금요일' | '토요일' | '알 수 없음'
 */
export function convertDayToKorean(day: string | null) {
  return DAY_MAPPING[day ?? ''] ?? '알 수 없음';
}

/**
 * @param day : '일' | '월' | '화' | '수' | '목' | '금' | '토'
 * @returns 'Sun' | 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat'
 */
export function convertDayToEnglish(day: string): string {
  return REVERSE_DAY_MAPPING[day] ?? '';
}

export function splitFormatDepartment(department: string) {
  const parts = department.split(' ');

  const name = parts[0];
  const code = parts[1]?.replace(/[()]/g, '') || '';
  return { name, code };
}

export function splitFormatDiagnosis(diagnosis: string) {
  if (!diagnosis) return ['', ''];
  // 괄호 안의 내용 추출
  const innerMatch = diagnosis.match(/\(([^)]+)\)/);

  if (innerMatch) {
    // 괄호가 있으면: 괄호 밖 문자열과 괄호 안 문자열 반환
    const outside = diagnosis.replace(/\s*\([^)]+\)/, '').trim();
    const inside = innerMatch[1].trim();
    return [outside, inside];
  }

  // 괄호가 없으면: 빈 문자열과 원래 문자열 반환
  return [diagnosis.trim(), ''];
}

// 시간 포맷팅을 위한 통합 함수
export const formatTime = {
  /**
   * HH:mm:ss 형식의 시간을 HH시MM분 형식으로 변환
   */
  toKoreanTime: (time: string | null) => {
    if (!time) return HOSPITAL_OPERATION_DATETIME.NOT_AVAILABLE_TIME;
    const [hour, minute] = time.split(':').map(Number);
    return `${String(hour).padStart(2, '0')}시${String(minute).padStart(2, '0')}분`;
  },

  /**
   * HH:mm:ss 형식의 시간을 오전/오후 HH:mm 형식으로 변환
   */
  toAmPmTime: (
    time: string | null,
    throwError: boolean = false
  ): string | null => {
    if (!time) return null;

    const timeMatch = time.match(/^([0-2]\d):([0-5]\d):([0-5]\d)$/);
    if (!timeMatch) {
      if (throwError) {
        throw new Error(
          `시간 형식이 올바르지 않습니다: ${time} (예: 13:30:00)`
        );
      }
      return null;
    }

    const [, hourStr, minuteStr] = timeMatch;
    let hour = parseInt(hourStr, 10);
    const minute = parseInt(minuteStr, 10);

    if (minute < 0 || minute > 59) {
      if (throwError) {
        throw new Error(
          `유효하지 않은 분 값입니다: ${minute} (0~59 사이여야 함)`
        );
      }
      return null;
    }

    const period = hour >= 12 ? '오후' : '오전';
    hour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;

    return `${period}:${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
  },

  /**
   * HH:mm:ss 형식의 시간을 오전/오후 H시 M분 형식으로 변환
   */
  toAmPmKoreanTime: (
    time: string | null,
    throwError: boolean = false
  ): string | null => {
    if (!time) return null;

    const timeMatch = time.match(/^([0-2]\d):([0-5]\d):([0-5]\d)$/);
    if (!timeMatch) {
      if (throwError) {
        throw new Error(
          `시간 형식이 올바르지 않습니다: ${time} (예: 13:30:00)`
        );
      }
      return null;
    }

    const [, hourStr, minuteStr] = timeMatch;
    let hour = parseInt(hourStr, 10);
    const minute = parseInt(minuteStr, 10);

    if (minute < 0 || minute > 59) {
      if (throwError) {
        throw new Error(
          `유효하지 않은 분 값입니다: ${minute} (0~59 사이여야 함)`
        );
      }
      return null;
    }

    const period = hour >= 12 ? '오후' : '오전';
    hour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;

    return `${period} ${hour}시${String(minute).padStart(2, '0')}분`;
  }
};

// 기존 함수들을 새로운 통합 함수를 사용하도록 수정
export const splitFormatTime = formatTime.toKoreanTime;
export const formatTimeToKorean = (time: string): string =>
  formatTime.toAmPmTime(time) ?? '';
export const transformToAmPmTime = formatTime.toAmPmTime;

// WEEKLY 항목 그룹화
export const groupWeeklyItems = (items: ResourceTimeSchema[]) => {
  const weeklyGroups: {
    [key: string]: {
      startTime: string;
      endTime: string;
      days: string[];
      resourceDiseaseIds: { resourceDiseaseId: string }[];
      remarks: string | null;
      startDate: string | null;
    };
  } = {};

  items
    .filter((item) => item.frequency === 'WEEKLY')
    .forEach((item) => {
      // startTime과 endTime이 null일 경우 기본값 설정
      const startTime = item.startTime ?? '00:00:00';
      const endTime = item.endTime ?? '00:00:00';
      const remarks = item.remarks ?? '';
      // key에 remarks를 포함하여 생성
      const key = `${startTime}-${endTime}-${remarks}`;

      if (!weeklyGroups[key]) {
        weeklyGroups[key] = {
          startTime,
          endTime,
          days: [],
          resourceDiseaseIds: [], // 배열 초기화
          remarks: item.remarks,
          startDate: item.startDate
        };
      }
      if (item.dayOfWeek) {
        weeklyGroups[key].days.push(convertDayToKorean(item.dayOfWeek));
      }
      // Remove duplicates and sort days
      weeklyGroups[key].days = Array.from(new Set(weeklyGroups[key].days)).sort(
        (a, b) => {
          const order = ['월', '화', '수', '목', '금', '토', '일'];
          return order.indexOf(a) - order.indexOf(b);
        }
      );
      // resourceDiseaseId를 객체로 추가 (중복 방지)
      if (item.resourceDiseaseId) {
        const idSet = new Set(
          weeklyGroups[key].resourceDiseaseIds.map(
            (obj) => obj.resourceDiseaseId
          )
        );
        if (!idSet.has(item.resourceDiseaseId)) {
          weeklyGroups[key].resourceDiseaseIds.push({
            resourceDiseaseId: item.resourceDiseaseId
          });
        }
      }
    });

  return Object.values(weeklyGroups);
};

// Get E_NDAYS items
export const getENDaysItems = (items: ResourceTimeSchema[]) => {
  return items.filter((item) => item.frequency === 'E_NDAYS');
};

/**
 * editableValues 객체를 생성하는 유틸리티 함수
 * @param templateId 템플릿 ID
 * @param availablePattern 사용 가능 패턴 ('ALL', 'REGULAR', 'IRREGULAR')
 * @param frequency 주기 ('WEEKLY', 'E_NDAYS')
 * @param data 추가 데이터 (startTime, endTime, days, interval 등)
 * @returns RequestPostAvailableFormSchema 타입의 editableValues 객체
 */
export const createEditableValues = (
  templateId: string,
  availablePattern: 'ALL' | 'REGULAR' | 'IRREGULAR',
  frequency: 'WEEKLY' | 'E_NDAYS',
  data: {
    startTime?: string | null;
    endTime?: string | null;
    days?: string[];
    interval?: number | null;
    remarks?: string | null;
    resourceDiseaseId?: string | null;
    startDate?: string | null;
  } = {}
): RequestPostAvailableFormSchema => {
  const baseValues = {
    templateId,
    availablePattern,
    frequency,
    remarks: data.remarks || null,
    resourceDiseaseId: data.resourceDiseaseId || undefined,
    startDate: data.startDate || null
  };

  if (frequency === 'WEEKLY') {
    return {
      ...baseValues,
      dayOfWeek: (data.days || []).map(convertDayToEnglish) as (
        | 'Sun'
        | 'Mon'
        | 'Tue'
        | 'Wed'
        | 'Thu'
        | 'Fri'
        | 'Sat'
      )[],
      interval: null,
      startTime:
        availablePattern === 'IRREGULAR'
          ? formatTime.toAmPmTime(data.startTime ?? '00:00:00')
          : null,
      endTime:
        availablePattern === 'IRREGULAR'
          ? formatTime.toAmPmTime(data.endTime ?? '00:00:00')
          : null
    } as unknown as RequestPostAvailableFormSchema;
  } else {
    return {
      ...baseValues,
      interval: data.interval || null,
      startTime:
        availablePattern === 'IRREGULAR'
          ? formatTime.toAmPmTime(data.startTime ?? '00:00:00')
          : null,
      endTime:
        availablePattern === 'IRREGULAR'
          ? formatTime.toAmPmTime(data.endTime ?? '00:00:00')
          : null
    } as unknown as RequestPostAvailableFormSchema;
  }
};
