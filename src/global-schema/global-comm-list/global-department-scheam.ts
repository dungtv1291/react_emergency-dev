import { z } from 'zod';

/**
 * @description
 * 진료과 리스트
 * @property {string} departmentId - 진료과 ID
 * @property {string} departmentName - 진료과 이름
 */
export const globalDepartmentListSchema = z.object({
  departmentId: z.string(),
  departmentName: z.string()
});
export const responseGlobalDeparmentListSchema = z.array(
  globalDepartmentListSchema
);

export type GlobalDepartmentListSchema = z.infer<
  typeof globalDepartmentListSchema
>;

// fetch할 때 사용하는 스키마
export type ResponseGlobalDepartmentListSchema = z.infer<
  typeof responseGlobalDeparmentListSchema
>;
