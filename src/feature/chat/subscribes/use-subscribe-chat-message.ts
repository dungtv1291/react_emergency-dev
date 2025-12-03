import { GlobalSupabaseChatMessageRealtime } from '@/domain/patient/types/supabase-subscribe-chat-message-types';
import { SupabaseClient } from '@supabase/supabase-js';
import { QueryClient } from '@tanstack/react-query';
import React from 'react';
import { useSubscribeChatMessageHandler } from '../hooks/use-subscribe-chat-message-handler';

interface UseSubscribeChatMessageProps {
  supabase: SupabaseClient;
  queryClient: QueryClient;
}

export const useSubscribeChatMessage = ({
  supabase,
  queryClient
}: UseSubscribeChatMessageProps) => {
  const { handleChatMessageById, handleChatMessageUnread } =
    useSubscribeChatMessageHandler({
      queryClient
    });
  React.useEffect(() => {
    const channel = supabase.channel('chatMsg');

    channel.on<GlobalSupabaseChatMessageRealtime>(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'chat_msg' },
      ({ new: consumer, eventType }) => {
        if (eventType === 'UPDATE' || eventType === 'INSERT') {
          // update new message
          handleChatMessageById(consumer.msg_id);
          // update unread message count
          handleChatMessageUnread(consumer.sender_id, consumer.room_id);
        }
      }
    );

    channel.subscribe((status, error) => {
      if (status === 'SUBSCRIBED') {
        console.log('Subscribed to chat message channel');
      } else {
        console.log('Failed to subscribe to chat message channel:', status);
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
