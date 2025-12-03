import { z } from 'zod';

export const bedPageBedZoneSchema = z.object({
  zoneId: z.string(),
  hospitalId: z.string(),
  zoneName: z.string(),
  zoneColor: z.string(),
  isShow: z.string(), // '1' | '0'
  groupType: z.string(),
  groupName: z.string(),
  rowIndex: z.number(),
  colIndex: z.number(),
  rowSpan: z.number(),
  colSpan: z.number(),
  bedAvailable: z.boolean(),
  zoneFilter: z.string()
});
export const returnResponseBedZoneSchema = z.array(bedPageBedZoneSchema);
export const bedPageBedZoneGroupSchema = z.object({
  groupType: z.string(),
  groupName: z.string(),
  bedZoneList: returnResponseBedZoneSchema
});

export const responseBedPageBedZoneSchema = z.array(bedPageBedZoneGroupSchema);

export type ReturnResponseBedZoneShema = z.infer<
  typeof returnResponseBedZoneSchema
>;
export type BedPageBedZoneSchema = z.infer<typeof bedPageBedZoneSchema>;
export type BedPageBedZoneGroupSchema = z.infer<
  typeof bedPageBedZoneGroupSchema
>;
export type ResponseBedPageBedZoneSchema = z.infer<
  typeof responseBedPageBedZoneSchema
>;
