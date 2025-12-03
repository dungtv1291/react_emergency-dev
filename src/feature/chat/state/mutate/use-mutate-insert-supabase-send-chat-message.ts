import { useMutation } from '@tanstack/react-query';
import { chatSupabaseMessageService } from '../../service/chat-supabase-service';

export const useMutateInsertSupabaseSendChatMessage = () => {
  return useMutation({
    mutationFn: chatSupabaseMessageService.sendMessage,
    onError: (error) => {
      console.error('useMutateInsertSupabaseSendChatMessage', error);
    }
  });
};
