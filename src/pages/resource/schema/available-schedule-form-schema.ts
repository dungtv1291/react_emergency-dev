import { z } from 'zod';

const TEMPLATE_ID = z.string().nonempty('서버오류 : 새로고침해주세요');

// 오전/오후 형식 및 24시간 형식 모두 지원하는 시간 스키마
const TIME_SCHEMA = z.string();

// 공통 스키마 (기존과 동일)
const DAY_OF_WEEK_SCHEMA = z
  .array(z.enum(['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']))
  .min(1, '최소 하나의 요일을 선택해주세요.');

const INTERVAL_SCHEMA = z.coerce
  .number()
  .int()
  .min(1, '최소값은 1이어야 합니다.')
  .max(7, '최대값은 7이어야 합니다.')
  .positive({ message: '최소값은 1이어야 합니다.' });

// 시간 변환 및 검증 로직을 위한 유틸리티 함수
const parseAndTransformTime = (
  value: string,
  field: string,
  ctx: z.RefinementCtx
): string | null => {
  if (!value || value.includes('--')) {
    ctx.addIssue({
      path: [field],
      code: z.ZodIssueCode.custom,
      message: '시간을 선택해주세요'
    });
    return null;
  }

  // 오전/오후 형식
  const ampmMatch = value.match(/^(오전|오후):(\d{1,2}):(\d{1,2})$/);
  if (ampmMatch) {
    const [, period, hourStr, minuteStr] = ampmMatch;
    let hour = parseInt(hourStr, 10);
    const minute = parseInt(minuteStr, 10);

    if (period === '오후' && hour !== 12) hour += 12;
    if (period === '오전' && hour === 12) hour = 0;

    return `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}:00`;
  }

  // 24시간 형식
  const twentyFourMatch = value.match(/^([01]\d|2[0-3]):([0-5]\d)$/);
  if (twentyFourMatch) {
    return `${value}:00`;
  }

  ctx.addIssue({
    path: [field],
    code: z.ZodIssueCode.custom,
    message: '시간 형식이 올바르지 않습니다 (예: 오전:09:10 또는 09:10)'
  });
  return null;
};

// irregularWeeklySchema 수정
const irregularWeeklySchema = z
  .object({
    templateId: TEMPLATE_ID,
    availablePattern: z.literal('IRREGULAR'),
    frequency: z.literal('WEEKLY'),
    dayOfWeek: DAY_OF_WEEK_SCHEMA,
    interval: INTERVAL_SCHEMA.nullable().default(null),
    startTime: TIME_SCHEMA,
    endTime: TIME_SCHEMA,
    remarks: z.string().nullable().default(null),
    resourceDiseaseId: z.string().optional(),
    startDate: z.string(),
    acceptCondition: z.enum(['EMERGENCY', 'ALL', 'BYPASS']).optional()
  })
  .superRefine((val, ctx) => {
    const parsedStartTime = parseAndTransformTime(
      val.startTime,
      'startTime',
      ctx
    );
    const parsedEndTime = parseAndTransformTime(val.endTime, 'endTime', ctx);

    if (parsedStartTime && parsedEndTime) {
      const startMinutes =
        parseInt(parsedStartTime.slice(0, 2)) * 60 +
        parseInt(parsedStartTime.slice(3, 5));
      const endMinutes =
        parseInt(parsedEndTime.slice(0, 2)) * 60 +
        parseInt(parsedEndTime.slice(3, 5));

      if (startMinutes >= endMinutes) {
        ctx.addIssue({
          path: ['endTime'],
          code: z.ZodIssueCode.custom,
          message: '종료 시간은 시작 시간보다 커야 합니다.'
        });
      } else {
        // 변환된 시간으로 값 업데이트
        val.startTime = parsedStartTime;
        val.endTime = parsedEndTime;
      }
    }
  });

// irregularENDaysSchema 수정
const irregularENDaysSchema = z
  .object({
    templateId: TEMPLATE_ID,
    availablePattern: z.literal('IRREGULAR'),
    frequency: z.literal('E_NDAYS'),
    interval: INTERVAL_SCHEMA,
    startTime: TIME_SCHEMA,
    endTime: TIME_SCHEMA,
    remarks: z.string().nullable().default(null),
    resourceDiseaseId: z.string().optional(),
    startDate: z.string(),
    acceptCondition: z.enum(['EMERGENCY', 'ALL', 'BYPASS']).optional()
  })
  .superRefine((val, ctx) => {
    const parsedStartTime = parseAndTransformTime(
      val.startTime,
      'startTime',
      ctx
    );
    const parsedEndTime = parseAndTransformTime(val.endTime, 'endTime', ctx);

    if (parsedStartTime && parsedEndTime) {
      const startMinutes =
        parseInt(parsedStartTime.slice(0, 2)) * 60 +
        parseInt(parsedStartTime.slice(3, 5));
      const endMinutes =
        parseInt(parsedEndTime.slice(0, 2)) * 60 +
        parseInt(parsedEndTime.slice(3, 5));

      if (startMinutes >= endMinutes) {
        ctx.addIssue({
          path: ['endTime'],
          code: z.ZodIssueCode.custom,
          message: '종료 시간은 시작 시간보다 커야 합니다.'
        });
      } else {
        // 변환된 시간으로 값 업데이트
        val.startTime = parsedStartTime;
        val.endTime = parsedEndTime;
      }
    }
  });

// 기존 스키마들 (allWeeklySchema, allENDaysSchema, regularWeeklySchema, regularENDaysSchema)은 변경 없음
const allWeeklySchema = z.object({
  templateId: TEMPLATE_ID,
  availablePattern: z.literal('ALL').optional(),
  frequency: z.literal('WEEKLY').optional(),
  dayOfWeek: DAY_OF_WEEK_SCHEMA,
  interval: INTERVAL_SCHEMA.nullable().default(null),
  startTime: TIME_SCHEMA.nullable().default(null),
  endTime: TIME_SCHEMA.nullable().default(null),
  remarks: z.string().nullable().default(null),
  resourceDiseaseId: z.string().optional(),
  startDate: z.string(),
  acceptCondition: z.enum(['EMERGENCY', 'ALL', 'BYPASS']).optional()
});

const allENDaysSchema = z.object({
  templateId: TEMPLATE_ID,
  availablePattern: z.literal('ALL'),
  frequency: z.literal('E_NDAYS'),
  interval: INTERVAL_SCHEMA,
  startTime: TIME_SCHEMA.nullable().default(null),
  endTime: TIME_SCHEMA.nullable().default(null),
  remarks: z.string().nullable().default(null),
  resourceDiseaseId: z.string().optional(),
  startDate: z.string(),
  acceptCondition: z.enum(['EMERGENCY', 'ALL', 'BYPASS']).optional()
});

const regularWeeklySchema = z.object({
  templateId: TEMPLATE_ID,
  availablePattern: z.literal('REGULAR'),
  frequency: z.literal('WEEKLY'),
  dayOfWeek: DAY_OF_WEEK_SCHEMA,
  interval: INTERVAL_SCHEMA.nullable().default(null),
  startTime: TIME_SCHEMA.nullable().default(null),
  endTime: TIME_SCHEMA.nullable().default(null),
  remarks: z.string().nullable().default(null),
  resourceDiseaseId: z.string().optional(),
  startDate: z.string(),
  acceptCondition: z.enum(['EMERGENCY', 'ALL', 'BYPASS']).optional()
});

const regularENDaysSchema = z.object({
  templateId: z.string(),
  availablePattern: z.literal('REGULAR'),
  frequency: z.literal('E_NDAYS'),
  interval: INTERVAL_SCHEMA,
  startTime: TIME_SCHEMA.nullable().default(null),
  endTime: TIME_SCHEMA.nullable().default(null),
  remarks: z.string().nullable().default(null),
  resourceDiseaseId: z.string().optional(),
  startDate: z.string(),
  acceptCondition: z.enum(['EMERGENCY', 'ALL', 'BYPASS']).optional()
});

// 최종 스키마
export const requestPostAvailableFormSchema = z.union([
  allWeeklySchema,
  allENDaysSchema,
  regularWeeklySchema,
  regularENDaysSchema,
  irregularWeeklySchema,
  irregularENDaysSchema
]);

export type RequestPostAvailableFormSchema = z.infer<
  typeof requestPostAvailableFormSchema
>;

// 실제 데이터 보낼 때 사용 하는 타입 검증 스키마
const irregularWeeklySchemaForApi = z.object({
  templateId: TEMPLATE_ID,
  availablePattern: z.string().nullable(),
  frequency: z.literal('WEEKLY').nullable(),
  dayOfWeek: z.string().nullable(),
  interval: INTERVAL_SCHEMA.nullable().default(null),
  startTime: TIME_SCHEMA.nullable().default(null),
  endTime: TIME_SCHEMA.nullable().default(null),
  remarks: z.string().nullable().default(null),
  resourceDiseaseId: z.string().optional(),
  startDate: z.string(),
  acceptCondition: z.enum(['EMERGENCY', 'ALL', 'BYPASS']).optional()
});

const irregularENDaysSchemaForApi = z.object({
  templateId: TEMPLATE_ID,
  availablePattern: z.string().nullable(),
  frequency: z.string().nullable(),
  interval: INTERVAL_SCHEMA,
  startTime: TIME_SCHEMA.nullable().default(null),
  endTime: TIME_SCHEMA.nullable().default(null),
  remarks: z.string().nullable().default(null),
  resourceDiseaseId: z.string().optional(),
  startDate: z.string(),
  acceptCondition: z.enum(['EMERGENCY', 'ALL', 'BYPASS']).optional()
});
// 실제 데이터 보낼 때 사용 하는 타입 검증 스키마
export const requestPostAvailableSchema = z.array(
  z.union([
    allWeeklySchema.extend({ dayOfWeek: z.string().nullable() }),
    allENDaysSchema.extend({ dayOfWeek: z.string().nullable() }),
    regularWeeklySchema.extend({ dayOfWeek: z.string().nullable() }),
    regularENDaysSchema.extend({ dayOfWeek: z.string().nullable() }),
    irregularWeeklySchemaForApi,
    irregularENDaysSchemaForApi
  ])
);
export type RequestPostAvailableSchema = z.infer<
  typeof requestPostAvailableSchema
>;
