// src/hooks/useAvailableScheduleValidation.ts
import { useFormContext } from 'react-hook-form';
import { RequestPostAvailableFormSchema } from '../schema/available-schedule-form-schema';

export const useAvailableScheduleValidation = () => {
  const { watch } = useFormContext<RequestPostAvailableFormSchema>();
  const availablePattern = watch('availablePattern');
  const frequency = watch('frequency');

  const interval = watch('interval') ?? null;
  const dayOfWeek = watch('dayOfWeek') ?? [];
  const startTime = watch('startTime') ?? null;

  const endTime = watch('endTime') ?? null;

  const isStep1Valid = !!availablePattern;

  const isStep2Valid = !!frequency;

  const isStep3Valid = validateStep3(
    availablePattern,
    frequency,
    interval,
    dayOfWeek,
    startTime,
    endTime
  );

  // 전체 폼 유효성 검사
  const isFormValid = isStep1Valid && isStep2Valid && isStep3Valid;

  return {
    isStep1Valid,
    isStep2Valid,
    isStep3Valid,
    isFormValid
  };
};
export function validateStep3(
  availablePattern: string | undefined,
  frequency: string | undefined,
  interval: number | null,
  dayOfWeek: string[],
  startTime: string | null,
  endTime: string | null
): boolean {
  const safeFrequency = frequency ?? ''; // undefined 방지

  if (
    (availablePattern === 'ALL' || availablePattern === 'REGULAR') &&
    safeFrequency === 'WEEKLY'
  ) {
    return Array.isArray(dayOfWeek) && dayOfWeek.length > 0;
  }

  if (
    (availablePattern === 'ALL' || availablePattern === 'REGULAR') &&
    safeFrequency === 'E_NDAYS'
  ) {
    return !!interval;
  }

  if (availablePattern === 'IRREGULAR' && safeFrequency === 'WEEKLY') {
    return (
      Array.isArray(dayOfWeek) &&
      dayOfWeek.length > 0 &&
      !!startTime &&
      !!endTime // 명시적으로 boolean 변환
    );
  }

  if (availablePattern === 'IRREGULAR' && safeFrequency === 'E_NDAYS') {
    return !!interval && !!startTime && !!endTime;
  }

  return false;
}
