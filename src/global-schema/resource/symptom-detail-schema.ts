import { z } from 'zod';

/**
 * @description
 * 질환별 자원 가용시간분류 스키마
 * interval은 1이상 또는 null이고,
 * interval이 1이상이면 요일(dayOfWeek)이 null이다.
 * interval이 null이면 요일(dayOfWeek)이 null이 아니다.
 * @property {string} resourceDiseaseId - 가용자원 아이디
 * @property {string} frequency - 빈도
 * @property {string | null} dayOfWeek - 요일
 * @property {number | null} interval - 간격(일)
 * @property {string} startTime - 시작시간
 * @property {string} endTime - 종료시간
 * @property {string | null} remarks - 비고
 * @property {string | null} startDate - 시작일
 */

export const resourceTimeSchema = z.object({
  resourceDiseaseId: z.string(),
  frequency: z.string().nullable(),
  dayOfWeek: z.string().nullable(),
  interval: z.number().nullable(),
  startTime: z.string().nullable(),
  endTime: z.string().nullable(),
  remarks: z.string().nullable(),
  startDate: z.string().nullable()
});

export const additionalInfoTimeSchema = z.object({
  ALL: z.array(resourceTimeSchema).optional(),
  REGULAR: z.array(resourceTimeSchema).optional(),
  IRREGULAR: z.array(resourceTimeSchema).optional()
}).optional();

export const additionalInfoSchema = z.object({
  ALL: additionalInfoTimeSchema,
  BYPASS: additionalInfoTimeSchema,
  EMERGENCY: additionalInfoTimeSchema
});

export const resourceDetailSchema = z.object({
  templateId: z.string(),
  hospitalId: z.string().nullable(),
  department: z.string(),
  symptoms: z.string(), // 추가: 증상 ID
  classification: z.string().nullable(),
  severity: z.string(),
  synonymName: z.string(), // 추가: 증상명
  imgUrl: z.string().nullable(), // 추가: 이미지 URL (nullable)
  severeDiseaseAvailable: z
    .object({
      allTimeList: z.array(resourceTimeSchema),
      regularTimeList: z.array(resourceTimeSchema),
      irregularTimeList: z.array(resourceTimeSchema)
    })
    .nullable(),
  additionalInfo: additionalInfoSchema.optional(),
  resourceType: z.string(),
  available: z.boolean()
});

export const responseResourceDetailSchema = z.array(resourceDetailSchema);
export type ResourceDetailSchema = z.infer<typeof resourceDetailSchema>;
export type ResponseResourceDetailSchema = z.infer<
  typeof responseResourceDetailSchema
>;

export type ResourceTimeSchema = z.infer<typeof resourceTimeSchema>;

/**
 * @Requeset
 */
export const requestResourceDetailSchema = z.string().nonempty();
export type RequestResourceDetailSchema = z.infer<
  typeof requestResourceDetailSchema
>;
