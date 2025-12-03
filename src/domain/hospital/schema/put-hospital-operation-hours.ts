import { z } from 'zod';

export const hospitalOperatingHourSchema = z
  .object({
    openTime: z.string().optional(),
    closeTime: z.string().optional()
  })
  .superRefine((values, ctx) => {
    const timeFields: Array<'openTime' | 'closeTime'> = [
      'openTime',
      'closeTime'
    ];
    const parsedTimes: Record<string, string | null> = {
      openTime: null,
      closeTime: null
    };

    timeFields.forEach((field) => {
      const value = values[field];
      if (!value || value.includes('--')) {
        ctx.addIssue({
          path: [field],
          code: z.ZodIssueCode.custom,
          message: '선택해주세요'
        });
        return;
      }

      const match = value.match(/^(오전|오후):(\d{1,2}):(\d{1,2})$/);
      if (!match) {
        ctx.addIssue({
          path: [field],
          code: z.ZodIssueCode.custom,
          message: '시간 형식이 올바르지 않습니다 (예: 오전:09:10)'
        });
        return;
      }

      const [, period, hourStr, minuteStr] = match;
      let hour = parseInt(hourStr, 10);
      const minute = parseInt(minuteStr, 10);

      if (period === '오후' && hour !== 12) hour += 12;
      if (period === '오전' && hour === 12) hour = 0;

      const formatted = `${hour.toString().padStart(2, '0')}:${minute
        .toString()
        .padStart(2, '0')}:00`;

      parsedTimes[field] = formatted;
    });

    // 시간 범위 검증 (openTime < closeTime)
    const open = parsedTimes.openTime;
    const close = parsedTimes.closeTime;

    if (open && close) {
      const openMinutes =
        parseInt(open.slice(0, 2)) * 60 + parseInt(open.slice(3, 5));
      const closeMinutes =
        parseInt(close.slice(0, 2)) * 60 + parseInt(close.slice(3, 5));

      if (openMinutes >= closeMinutes) {
        ctx.addIssue({
          path: ['closeTime'],
          code: z.ZodIssueCode.custom,
          message:
            '시간 범위가 유효하지 않습니다 (시작 시간은 종료 시간보다 앞서야 합니다)'
        });
      } else {
        values.openTime = open;
        values.closeTime = close;
      }
    }
  });

export type HospitalOperatingHour = Omit<
  z.infer<typeof hospitalOperatingHourSchema>,
  'openTime' | 'closeTime'
> & {
  openTime: string;
  closeTime: string;
};
