import { z } from 'zod';

export const bedListDownloadResponseSchema = z.string();

export type BedListDownloadResponse = z.infer<
  typeof bedListDownloadResponseSchema
>;