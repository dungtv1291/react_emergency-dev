import { GlobalSupabaseChatMessageRealtime } from '@/domain/patient/types/supabase-subscribe-chat-message-types';
import { SupabaseClient } from '@supabase/supabase-js';
import { QueryClient } from '@tanstack/react-query';
import React from 'react';

interface UseSubscribeLocationProps {
  supabase: SupabaseClient;
  queryClient: QueryClient;
}

export const useSubscribeLocation = ({
  supabase,
  queryClient
}: UseSubscribeLocationProps) => {

  React.useEffect(() => {
    const channel = supabase.channel('location');

    channel.on<GlobalSupabaseChatMessageRealtime>(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'location' },
      ({ new: consumer, eventType }) => {
        console.log('listen location', consumer);
        if (eventType === 'UPDATE' || eventType === 'INSERT') {
        }
      }
    );

    channel.subscribe((status, error) => {
      if (status === 'SUBSCRIBED') {
        console.log('Subscribed to location channel');
      } else {
        console.log('Failed to subscribe to location channel:', status);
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
