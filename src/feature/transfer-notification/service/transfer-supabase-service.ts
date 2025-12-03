import {
  SUPABASE_ANON_KEY,
  SUPABASE_URL
} from '@/components/@global/global-supabase-consumer-realtime';
import { AUTH_TOKEN_SESSION_STORAGE } from '@/utils/auth-storage-utils';

export const updateTransferNotificationAsRead = async ({
  hospitalId,
  transferRequestId,
  transferPatientId,
  requestHospitalId,
  linkedPatientId
}: {
  hospitalId: string;
  transferRequestId: string;
  transferPatientId: string;
  requestHospitalId: string;
  linkedPatientId: string;
}) => {
  try {
    const accessToken = AUTH_TOKEN_SESSION_STORAGE.getAccessToken();
    await fetch(`${SUPABASE_URL}/rest/v1/transfer`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        apikey: SUPABASE_ANON_KEY,
        'Content-Type': 'application/json',
        Prefer: 'resolution=merge-duplicates'
      },
      body: JSON.stringify({
        response_hospital_id: hospitalId,
        transfer_request_id: transferRequestId,
        transfer_patient_id: transferPatientId,
        request_hospital_id: requestHospitalId,
        linked_patient_id: linkedPatientId,
        is_read: true
      })
    });
  } catch (error) {
    console.error(error);
    throw error;
  }
};
