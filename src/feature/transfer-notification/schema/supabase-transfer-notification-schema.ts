import { z } from 'zod';

export const supabaseTransferNotificationSchema = z.object({
  transfer_request_id: z.string(),
  transfer_patient_id: z.string(),
  request_hospital_id: z.string(),
  response_hospital_id: z.string(),
  linked_patient_id: z.string(),
  created_at: z.string(),
  updated_at: z.string(),
  is_read: z.boolean()
});

export type SupabaseTransferNotificationSchema = z.infer<
  typeof supabaseTransferNotificationSchema
>;

export const supabaseTransferNotificationListSchema = z.array(
  supabaseTransferNotificationSchema
);

export type SupabaseTransferNotificationListSchema = z.infer<
  typeof supabaseTransferNotificationListSchema
>;
