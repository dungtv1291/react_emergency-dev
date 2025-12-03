import React from 'react';

interface UseTimePickerScrollProps {
  open: boolean;
  periodState: string;
  hourState: number | null;
  minuteState: number | null;
  updateTime: (type: 'period' | 'hour' | 'minute', newValue: string) => void;
}

export const useTimePickerScroll = ({
  open,
  periodState,
  hourState,
  minuteState,
  updateTime
}: UseTimePickerScrollProps) => {
  const periodScrollRef = React.useRef<HTMLDivElement>(null);
  const hourScrollRef = React.useRef<HTMLDivElement>(null);
  const minuteScrollRef = React.useRef<HTMLDivElement>(null);
  const itemHeight = 40;
  const paddingItems = 2;

  const scrollToCenter = (
    ref: React.RefObject<HTMLDivElement>,
    value: number | string | null,
    type: 'period' | 'hour' | 'minute' // 여기에 추가!
  ) => {
    const element = ref.current;
    if (!element || value === null) return;

    requestAnimationFrame(() => {
      const containerHeight = element.clientHeight;
      const centerOffset = (containerHeight - itemHeight) / 2;

      // 변경
      let index = 0;
      if (type === 'period') {
        index = ['오전', '오후'].indexOf(String(value));
      } else if (type === 'hour') {
        index = (Number(value) || 1) - 1; // 1~12 → 0~11
      } else if (type === 'minute') {
        index = [0, 30].indexOf(Number(value)); // 0 or 30 → 0 or 1
      }

      const scrollPosition = (index + paddingItems) * itemHeight - centerOffset;
      element.scrollTo({ top: scrollPosition, behavior: 'smooth' });
    });
  };

  const debounce = (
    func: (
      type: 'period' | 'hour' | 'minute',
      e: React.UIEvent<HTMLElement>
    ) => void,
    wait: number
  ) => {
    let timeout: NodeJS.Timeout;
    return (
      ...args: [
        type: 'period' | 'hour' | 'minute',
        e: React.UIEvent<HTMLElement>
      ]
    ) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => func(...args), wait);
    };
  };

  const handleScroll = (
    type: 'period' | 'hour' | 'minute',
    e: React.UIEvent<HTMLElement>
  ) => {
    const target = e.target as HTMLElement;
    if (!target || !('scrollTop' in target)) return;

    const scrollTop = target.scrollTop;
    // ✅ 수정: 패딩 아이템을 고려한 정확한 인덱스 계산
    const index =
      Math.round((scrollTop + itemHeight * paddingItems) / itemHeight) -
      paddingItems;

    if (type === 'period') {
      const periods = ['오전', '오후'];
      const period = periods[index] || periodState;
      if (period !== periodState) {
        updateTime('period', period);
        scrollToCenter(periodScrollRef, period, 'period');
      }
    } else if (type === 'hour') {
      let hour = index + 1; // 0~11 → 1~12
      if (hour >= 1 && hour <= 12) {
        // ✅ 수정: 범위 검증 강화

        if (hour <= 12 && hour !== hourState) {
          updateTime('hour', String(hour));
          scrollToCenter(hourScrollRef, hour, 'hour'); // ✅ 수정: 중앙 정렬 활성화
        }
      }
    } else if (type === 'minute') {
      const minutes = [0, 30];
      let minute = minutes[index] ?? minuteState;
      if (minute !== undefined) {
        if (minute !== minuteState) {
          updateTime('minute', String(minute));
          scrollToCenter(minuteScrollRef, minute, 'minute'); // ✅ 수정: 중앙 정렬 활성화
        }
      }
    }
  };

  const debouncedPeriodScroll = debounce(handleScroll, 100);
  const debouncedHourScroll = debounce(handleScroll, 100);
  const debouncedMinuteScroll = debounce(handleScroll, 100);

  React.useEffect(() => {
    if (open) {
      setTimeout(() => {
        let validHour = hourState;
        let validMinute = minuteState;

        scrollToCenter(periodScrollRef, periodState, 'period');
        if (validHour) scrollToCenter(hourScrollRef, validHour, 'hour');
        if (validMinute !== null)
          scrollToCenter(minuteScrollRef, validMinute, 'minute');
      }, 50);
    }
  }, [open]);

  return {
    periodScrollRef,
    hourScrollRef,
    minuteScrollRef,
    paddingItems,
    debouncedPeriodScroll,
    debouncedHourScroll,
    debouncedMinuteScroll,
    scrollToCenter
  };
};
