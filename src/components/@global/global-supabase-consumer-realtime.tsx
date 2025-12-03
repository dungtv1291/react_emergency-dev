import { useFetchSupabasePatientStatusQuery } from '@/domain/patient/state/query/use-fetch-supabase-patient-field-query';
import { useSubscribePatientList } from '@/domain/patient/subscribe/use-subscribe-patient-list';
import { useSubscribeTransferPatientList } from '@/domain/transfer/subscribe/use-subscribe-transfer-patient-list';
import { useSubscribeChatMember } from '@/feature/chat/subscribes/use-subscribe-chat-member';
import { useSubscribeChatMessage } from '@/feature/chat/subscribes/use-subscribe-chat-message';
import { useSubscribeChatRoom } from '@/feature/chat/subscribes/use-subscribe-chat-room';
import { useSubscribeLocation } from '@/feature/chat/subscribes/use-subscribe-location';

import { useGlobalAuthStore } from '@/global-state/store/use-global-auth-store';
import { useRefreshHandler } from '@/hooks/use-refresh-handler';
import { createClient } from '@supabase/supabase-js';
import { useQueryClient } from '@tanstack/react-query';
import React from 'react';
interface GlobalSupabaseConsumerRealtimeProps {
  children: React.ReactNode;
}
/**
 * @alias SUPABASE_URL
 * @description Supabase URL fetch
 *
 */
export const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;

/**
 * @alias SUPABASE_ANON_KEY
 * @description Supabase Anon Key fetch
 *      header :{
 *        apikey: SUPABASE_ANON_KEY
 *     }
 */
export const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABSE_KEY;

/**
 * patient inputField -> input_field_id -> CREATE | DELETE 이면 추가 삭제 요청임
 */
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const GlobalSupabaseConsumerRealtime = ({
  children
}: GlobalSupabaseConsumerRealtimeProps) => {
  const queryClient = useQueryClient();
  const { accessToken, userInfo } = useGlobalAuthStore();
  const hospitalId = userInfo?.hospitalId;
  const uniqueId = userInfo?.uniqId as string;

  // 새로 고침이 일어날 때 환자 상태를 DONE으로 변경
  useRefreshHandler({ uniqueId: userInfo?.uniqId });

  // 최초 환자 정보 GET  & 사용자의 환자 Field STATUS EDIT 상태 DONE으로 변경
  useFetchSupabasePatientStatusQuery({
    uniqueId
  });
  useSubscribePatientList({ supabase, queryClient });

  // 전원 요청 데이터 구독
  useSubscribeTransferPatientList({ supabase, queryClient, hospitalId });

  // chat subscribes

  useSubscribeChatMember({ queryClient, supabase });
  useSubscribeChatMessage({ queryClient, supabase });
  useSubscribeChatRoom({ queryClient, supabase });

  // location subscribes
  useSubscribeLocation({ queryClient, supabase });
  React.useEffect(() => {
    if (!accessToken) {
      return;
    }

    supabase.realtime.setAuth(accessToken);
  }, [accessToken]);

  return <>{children}</>;
};

export default GlobalSupabaseConsumerRealtime;
