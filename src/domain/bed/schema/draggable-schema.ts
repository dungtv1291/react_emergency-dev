import { bedZoneSchema } from '@/global-schema/station/station-bed-schema';
import { z } from 'zod';

export const draggableSchema = z.object({
  bedId: z.string(),
  rowIndex: z.number(),
  rowSpan: z.number(),
  colIndex: z.number(),
  colSpan: z.number(),
  zoneId: z.string(),

  // todo : remove nullable 팀장님한테 요청하기
  zoneColor: z.string().nullable(),
  bedName: z.string().nullable(),
  zoneName: z.string().nullable(),
  ...bedZoneSchema.shape
});

export type DraggableSchema = z.infer<typeof draggableSchema>;

export const validatedColRow = draggableSchema.pick({
  colIndex: true,
  colSpan: true,
  rowIndex: true,
  rowSpan: true
});

export type ValidatedColRow = z.infer<typeof validatedColRow>;
