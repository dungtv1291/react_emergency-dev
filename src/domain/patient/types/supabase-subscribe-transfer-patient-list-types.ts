export interface GlobalSupabaseTransferRealtime {
  transfer_request_id: string;
  transfer_patient_id: string;
  request_hospital_id: string;
  response_hospital_id: string;
  linked_patient_id: string;
  created_at: string;
  updated_at: string;
  is_read: boolean;
  transfer_type: 'EMERGENCY' | 'GENERAL';
}
