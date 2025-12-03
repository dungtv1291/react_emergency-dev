import { z } from 'zod';

export const realtimeLocationSchema = z.object({
  id: z.number(),
  prmd_id: z.string(),
  lat: z.string(),
  lot: z.string(),
  status: z.string(),
  ktas: z.number(),
  created_at: z.string(),
});

export type RealtimeLocationSchema = z.infer<typeof realtimeLocationSchema>;