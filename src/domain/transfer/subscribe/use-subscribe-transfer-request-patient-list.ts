import { GlobalSupabaseTransferRealtime } from '@/domain/patient/types/supabase-subscribe-transfer-patient-list-types';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';
import { SupabaseClient } from '@supabase/supabase-js';
import { QueryClient } from '@tanstack/react-query';
import React from 'react';
import {
  TransferListSchema,
  TransferRequestSchema
} from '../schema/transfer-patient-fetch-schema';
import { transferRequestPatientQueryOption } from '../state/query/options/fetch-transfer-request-patient-option';

interface UseSubscribeTransferRequestPatientListProps {
  supabase: SupabaseClient;
  queryClient: QueryClient;
  hospitalId?: string | null;
}
// const requestQueryKey = createQueryKey.transfer.request();
/**
 *
 * request hospital channel에서 consumer.transfer_patient_id로 request/patient/{transferPatientId}로 fetch해서  queryKey가 createQueryKey.transfer 인 전원요청 목록에서 해당 요청을 찾아서 업데이트 해야함
 */
export const useSubscribeTransferRequestPatientList = ({
  supabase,
  queryClient,
  hospitalId
}: UseSubscribeTransferRequestPatientListProps) => {
  React.useEffect(() => {
    if (!hospitalId) {
      return;
    }
    const channel = supabase.channel('public:transfer:request');

    channel.on<GlobalSupabaseTransferRealtime>(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'transfer',
        filter: `request_hospital_id=eq.${hospitalId}` // 현재 병원이 요청한 전원
      },
      async ({ new: consumer, old: oldData, eventType }) => {
        if (eventType === 'UPDATE' || eventType === 'INSERT') {
          const updatedTransferData: TransferRequestSchema =
            await queryClient.fetchQuery({
              ...transferRequestPatientQueryOption(consumer.transfer_patient_id)
            });
          if (!updatedTransferData) {
            return;
          }
          queryClient.setQueryData<TransferListSchema>(
            createQueryKey.transfer.request(
              consumer?.transfer_type
                ? (consumer.transfer_type as 'EMERGENCY' | 'GENERAL')
                : ''
            ),
            (oldData) => {
              if (!oldData) {
                return [updatedTransferData];
              }
              const existingIndex = oldData.findIndex(
                (item) =>
                  item.patient.transferPatientId ===
                  consumer.transfer_patient_id
              );
              if (existingIndex > -1) {
                const newData = [...oldData];
                newData[existingIndex] = updatedTransferData;
                return newData;
              }
              return [...oldData, updatedTransferData];
            }
          );
        }

        if (eventType === 'DELETE') {
          console.log('REQUEST - DELETE EVENT: ', oldData);
        }
      }
    );

    channel.subscribe((status, error) => {
      if (status === 'SUBSCRIBED') {
        console.log('Subscribed to transfer request channel');
      } else {
        console.log('Failed to subscribe to transfer request channel:', status);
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
