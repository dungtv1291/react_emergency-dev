import { GlobalSupabaseChatMemberRealtime } from '@/domain/patient/types/supabase-subscribe-chat-member-types';
import { SupabaseClient } from '@supabase/supabase-js';
import { QueryClient } from '@tanstack/react-query';
import React from 'react';

interface UseSubscribeChatMemberProps {
  supabase: SupabaseClient;
  queryClient: QueryClient;
}
export const useSubscribeChatMember = ({
  supabase,
  queryClient
}: UseSubscribeChatMemberProps) => {
  React.useEffect(() => {
    const channel = supabase.channel('chatMember');

    channel.on<GlobalSupabaseChatMemberRealtime>(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'chat_mber' },
      ({ new: consumer, eventType }) => {
        console.log('채팅 멤버 구독 consumer', consumer);
        if (eventType === 'UPDATE' || eventType === 'INSERT') {
          console.log(consumer, '채팅멤버 구독');
          // 특정 채팅방 목록 업데이트 하기 (추가, 삭제, 생성)
        }
      }
    );

    channel.subscribe((status, error) => {
      if (status === 'SUBSCRIBED') {
        console.log('Subscribed to ChatMember request channel');
      } else {
        console.log(
          'Failed to subscribe to ChatMember request channel:',
          status
        );
        if (error) {
          console.log('Error details:', error);
        }
      }
    });

    return () => {
      supabase.removeChannel(channel);
    };
  }, [supabase, queryClient]);
};
