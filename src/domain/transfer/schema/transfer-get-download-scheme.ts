import { z } from 'zod';

export const transferGetDownloadSchema = z.object({
  transferType: z.string().default('EMERGENCY'),
  fromDate: z.string().nullable(),
  toDate: z.string().nullable()
});

export type TransferGetDownloadSchema = z.infer<
  typeof transferGetDownloadSchema
>;
