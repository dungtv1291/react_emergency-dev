import { z } from 'zod';

export const chatUnreadResponseSchema = z.number();

export type ChatUnreadResponse = z.infer<typeof chatUnreadResponseSchema>;
