import { SupabaseClient } from '@supabase/supabase-js';
import { QueryClient } from '@tanstack/react-query';
import { useSubscribeTransferRequestPatientList } from './use-subscribe-transfer-request-patient-list';
import { useSubscribeTransferResponsePatientList } from './use-subscribe-transfer-response-patient-list';

interface UseSubscribeTransferPatientListProps {
  supabase: SupabaseClient;
  queryClient: QueryClient;
  hospitalId?: string | null;
}

/**
 * transfer 테이블의 변경사항을 구독하는 통합 훅
 * 1. request_hospital_id 기반 (내가 요청한 전원 관련 변경사항)
 * 2. response_hospital_id 기반 (내가 응답하는 전원 관련 변경사항)
 */
export const useSubscribeTransferPatientList = ({
  supabase,
  queryClient,
  hospitalId
}: UseSubscribeTransferPatientListProps) => {
  // // 요청 병원으로서의 구독 (request_hospital_id 기반)
  useSubscribeTransferRequestPatientList({
    supabase,
    queryClient,
    hospitalId
  });

  // // 응답 병원으로서의 구독 (response_hospital_id 기반)
  useSubscribeTransferResponsePatientList({
    supabase,
    queryClient,
    hospitalId
  });
};
