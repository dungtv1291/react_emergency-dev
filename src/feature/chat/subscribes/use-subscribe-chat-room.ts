import { useGlobalAuthStore } from '@/global-state/store/use-global-auth-store';
import { SupabaseClient } from '@supabase/supabase-js';
import { QueryClient } from '@tanstack/react-query';
import React from 'react';

interface UseSubscribeChatListProps {
  supabase: SupabaseClient;
  queryClient: QueryClient;
}

export const useSubscribeChatRoom = ({
  supabase
}: UseSubscribeChatListProps) => {
  const userInfo = useGlobalAuthStore((state) => state.userInfo);
  React.useEffect(() => {
    if (!userInfo?.uniqId) {
      return;
    }
    const channel = supabase.channel('public:chat_room');
    channel.on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'chat_room'
      },
      (payload) => {
        console.log(payload, '<-----------------------');
      }
    );
    channel.subscribe((status) => {
      if (status === 'SUBSCRIBED') {
        console.log('chat_room 구독 성공');
      }
    });

    return () => {
      channel.unsubscribe();
      supabase.removeChannel(channel);
    };
  }, [userInfo?.uniqId, supabase]);
};
