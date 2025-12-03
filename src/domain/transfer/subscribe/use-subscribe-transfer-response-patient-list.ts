import { GlobalSupabaseTransferRealtime } from '@/domain/patient/types/supabase-subscribe-transfer-patient-list-types';
import { SupabaseClient } from '@supabase/supabase-js';
import { QueryClient } from '@tanstack/react-query';
import React from 'react';
import { useTransferResponseHandler } from './use-transfer-response-handler';

interface UseSubscribeTransferResponsePatientListProps {
  supabase: SupabaseClient;
  queryClient: QueryClient;
  hospitalId?: string | null;
}

export const useSubscribeTransferResponsePatientList = ({
  supabase,
  queryClient,
  hospitalId
}: UseSubscribeTransferResponsePatientListProps) => {
  const { handleResponseUpdate } = useTransferResponseHandler({
    queryClient
  });
  React.useEffect(() => {
    if (!hospitalId) {
      return;
    }
    const channel = supabase.channel('public:transfer:response');

    channel.on<GlobalSupabaseTransferRealtime>(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'transfer',
        filter: `response_hospital_id=eq.${hospitalId}` // 현재 병원이 응답하는 전원
      },
      async ({ new: consumer, eventType }) => {
        if (eventType === 'UPDATE' || eventType === 'INSERT') {
          console.log(
            `Received ${eventType} event for response ID: ${consumer.transfer_request_id}`
          );

          // incoming 데이터 업데이트
          await handleResponseUpdate(consumer, eventType);
        }
      }
    );

    channel.subscribe((status, error) => {
      if (status === 'SUBSCRIBED') {
        console.log('Subscribed to transfer response channel');
      } else {
        console.log(
          'Failed to subscribe to transfer response channel:',
          status
        );
        if (error) {
          console.log('Error details:', error);
        }
      }
    });

    // 컴포넌트 언마운트 시 채널 구독 해제
    return () => {
      supabase.removeChannel(channel);
    };
  }, [supabase, queryClient, hospitalId]);
};
