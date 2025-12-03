import { useMutation } from '@tanstack/react-query';

import { chatSupabaseMemberService } from '../../service/chat-supabase-service';

export const useMutateUpsertSupabaseChatMember = () => {
  return useMutation({
    mutationFn: chatSupabaseMemberService.updateMember
  });
};
