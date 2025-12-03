import {
  SUPABASE_ANON_KEY,
  SUPABASE_URL
} from '@/components/@global/global-supabase-consumer-realtime';
import { ResponseRealtimePatientFieldStatusSchema } from '@/global-schema/supabase/realtime-patient-field-status-schema';
import { AUTH_TOKEN_SESSION_STORAGE } from '@/utils/auth-storage-utils';
import { UpdateSupabasePatientFieldStatusSchema } from '../schema/supabase-patient-field-schema';

// supabase 상태 업데이트 (DONE, EDIT)
export const updateSupabasePatientFieldStatus = async <
  T extends UpdateSupabasePatientFieldStatusSchema
>({
  inputFieldId,
  patientId,
  status,
  hospitalId,
  updater_id,
  updater_name
}: T) => {
  if (!patientId) throw new Error('환자 아이디가 없습니다.');
  try {
    const accessToken = AUTH_TOKEN_SESSION_STORAGE.getAccessToken();

    const response = await fetch(`${SUPABASE_URL}/rest/v1/patient`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        apikey: SUPABASE_ANON_KEY,
        'Content-Type': 'application/json',
        Prefer: 'resolution=merge-duplicates'
      },
      body: JSON.stringify({
        patient_id: patientId,
        input_field_id: inputFieldId,
        status: status,
        updater_id: updater_id,
        hospital_id: hospitalId,
        updater_name: updater_name
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.log('Error:', errorData);
      // 추가적인 조건 확인
      if (
        errorData.message.includes(
          'duplicate key value violates unique constraint'
        )
      ) {
        console.log('중복 키 오류 발생. 데이터가 이미 존재합니다.');
      }
    }
  } catch (error) {
    throw error;
  }
};

export const updateStatusToDoneOnReload = async (
  editFields: ResponseRealtimePatientFieldStatusSchema
) => {
  try {
    if (editFields.length === 0) return;
    // 각 환자의 상태를 DONE으로 업데이트
    const accessToken = AUTH_TOKEN_SESSION_STORAGE.getAccessToken();
    for (const patient of editFields) {
      await fetch(
        `${SUPABASE_URL}/rest/v1/patient?patient_id=eq.${patient.patient_id}&input_field_id=eq.${patient.input_field_id}`,
        {
          method: 'PATCH',
          headers: {
            Authorization: `Bearer ${accessToken}`,
            apikey: SUPABASE_ANON_KEY,
            'Content-Type': 'application/json',
            Prefer: 'return=minimal'
          },
          body: JSON.stringify({
            status: 'DONE',
            updater_id: patient.updater_id,
            input_field_id: patient.input_field_id,
            patient_id: patient.patient_id
          })
        }
      );
    }
  } catch (error) {
    console.error('❌ 새로 고침 시 Supabase 상태 업데이트 실패:', error);
  }
};
