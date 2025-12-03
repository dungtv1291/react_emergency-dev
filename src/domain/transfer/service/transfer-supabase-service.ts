import {
  SUPABASE_ANON_KEY,
  SUPABASE_URL
} from '@/components/@global/global-supabase-consumer-realtime';
import { AUTH_TOKEN_SESSION_STORAGE } from '@/utils/auth-storage-utils';
import { SupabaseTransferSchema } from '../schema/supabase-transfer-patient-schema';

export const supabaseTransferRequest = async (
  data: SupabaseTransferSchema[]
) => {
  try {
    const accessToken = AUTH_TOKEN_SESSION_STORAGE.getAccessToken();
    const promises = data.map((item) =>
      fetch(`${SUPABASE_URL}/rest/v1/transfer`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          apikey: SUPABASE_ANON_KEY,
          'Content-Type': 'application/json',
          Prefer: 'resolution=merge-duplicates'
        },
        body: JSON.stringify(item)
      })
    );

    await Promise.all(promises);
  } catch (error) {
    console.error('Transfer request failed:', error);
    throw error;
  }
};

export const supabaseTransferResponse = async (
  data: SupabaseTransferSchema
) => {
  try {
    const accessToken = AUTH_TOKEN_SESSION_STORAGE.getAccessToken();
    const res = await fetch(`${SUPABASE_URL}/rest/v1/transfer`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        apikey: SUPABASE_ANON_KEY,
        'Content-Type': 'application/json',
        Prefer: 'resolution=merge-duplicates'
      },
      body: JSON.stringify(data)
    });

    return res;
  } catch (error) {
    console.error(error);
    throw error;
  }
};
