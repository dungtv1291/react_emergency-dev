import { z } from 'zod';

export const paramedicSchema = z.object({
  prmdId: z.string(),
  prmdNm: z.string()
});

export type Paramedic = z.infer<typeof paramedicSchema>;

export const paramedicListSchema = z.array(paramedicSchema);
export type ParamedicListSchema = z.infer<typeof paramedicListSchema>;

export const paramedicRequestSchema = z.object({
  prmdId: z.string(),
  emergencyParamedicList: paramedicListSchema
});

export type ParamedicRequestSchema = z.infer<typeof paramedicRequestSchema>;
