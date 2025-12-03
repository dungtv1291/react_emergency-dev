import { patientMessageQueue } from '@/domain/patient/message-queue/patient-queue';
import { GlobalSupabasePatientRealtime } from '@/domain/patient/types/supabase-subscribe-patient-list-types';
import { SupabaseClient } from '@supabase/supabase-js';
import { QueryClient } from '@tanstack/react-query';
import React from 'react';
import { useFetchAndAddPatient } from '../hooks/use-fetch-and-add-patient';
import { useFetchAndDeletePatient } from '../hooks/use-fetch-and-delete-patient';
import { useFetchAndUpdatePatient } from '../hooks/use-fetch-and-update-patient';
import { setPatientInputFieldStoreFields } from '../state/store/use-patient-input-field-store';
import { TRANSFER_PATIENT_QUERY_KEY } from '@/tanstack-query-key/admin-transfer-patient-key';

interface UseUpdatePatientListProps {
  supabase: SupabaseClient;
  queryClient: QueryClient;
}
export const useSubscribePatientList = ({
  supabase,
  queryClient
}: UseUpdatePatientListProps) => {
  // 환자 정보 업데이트 훅
  const fetchAndUpdatePatient = useFetchAndUpdatePatient({ queryClient });
  // 환자 정보 추가 훅
  const fetchAndAddPatient = useFetchAndAddPatient({ queryClient });
  // 환자 정보 삭제 훅
  const fetchAndDeletePatient = useFetchAndDeletePatient({ queryClient });
  React.useEffect(() => {
    const channel = supabase.channel('public:patient');

    channel.on<GlobalSupabasePatientRealtime>(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'patient' },
      async ({ new: consumer, eventType }) => {
        if (eventType === 'UPDATE' || eventType === 'INSERT') {
          console.log(consumer, 'consumer');
          if (consumer.input_field_id === 'DELETED') {
            await fetchAndDeletePatient.deletePatient(consumer.patient_id);
            return;
          }
          // 환자 생성 시 제외
          if (consumer.input_field_id !== 'CREATED') {
            setPatientInputFieldStoreFields({
              patientId: consumer.patient_id,
              input_field_id: consumer.input_field_id,
              status: consumer.status,
              updater_id: consumer.updater_id,
              updater_name: consumer.updater_name
            });
          }

          if (consumer.status === 'DONE') {
            // @todo 조건문 리팩토링
            if (consumer.input_field_id === 'CREATED') {
              await fetchAndAddPatient(consumer.patient_id);
              if (
                typeof window !== 'undefined' &&
                window.location.pathname === '/admin/patient'
              ) {
                queryClient.invalidateQueries({
                  queryKey: [TRANSFER_PATIENT_QUERY_KEY]
                });
              }

              return;
            }
            // 전원에서 환자 업데이트 하므로 중복 방지
            if (consumer.input_field_id === 'TRANSFER_REQUEST') {
              return;
            }

            if (consumer.input_field_id === 'TRANSFER_RESPONSE') {
              await fetchAndUpdatePatient(
                consumer.patient_id,
                consumer.input_field_id
              );
              return;
            }
            // ------------------------------------
            // await fetchAndUpdatePatient(
            //   consumer.patient_id,
            //   consumer.input_field_id
            // );
            // 변경된 환자 데이터를 Message Queue에 추가
            patientMessageQueue.handleBatchUpdate({
              type: 'TABLE_UPDATE',
              patientId: consumer.patient_id,
              hospitalId: consumer.hospital_id,
              updaterId: consumer.updater_id,
              fieldId: consumer.input_field_id
            });

            return;
          }
        }
      }
    );

    channel.subscribe((status, error) => {
      if (status === 'SUBSCRIBED') {
        console.log('Subscribed to patient channel ');
      } else {
        console.log('Failed to subscribe to patient channel:', status);
        if (error) {
          console.log('Error details:', error);
        }
      }
    });

    // 컴포넌트 언마운트 시 채널 구독 해제
    return () => {
      supabase.removeChannel(channel);
    };
  }, [supabase, queryClient, fetchAndUpdatePatient, fetchAndAddPatient]);
};
