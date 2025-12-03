import { z } from 'zod';

/**
 * @description 병원 운영 시간 스키마
 * @param {dayOfWeek|'DAY'} : 정규시간
 * @param {dayOfWeek|'WEEK'} : 토요일
 */
export const hospitalOperationHoursSchema = z.object({
  dayOfWeek: z.enum(['DAY', 'WEEK']),
  openTime: z.string().nullable(),
  closeTime: z.string().nullable()
});
export const responseHospitalOperationHoursSchema = z.array(
  hospitalOperationHoursSchema
);

export type HospitalOperationHoursSchema = z.infer<
  typeof hospitalOperationHoursSchema
>;
export type ResponseHospitalOperationHoursSchema = z.infer<
  typeof responseHospitalOperationHoursSchema
>;
