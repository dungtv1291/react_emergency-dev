import { useMutation } from '@tanstack/react-query';
import { chatSupabaseMemberService } from '../../service/chat-supabase-service';

export const useMutateInsertSupabaseChatMember = () => {
  return useMutation({
    mutationFn: chatSupabaseMemberService.insertMember,
    onError: (error) => {
      console.log('useMutateInsertSupabaseChatMember 오류 : ', error);
    }
  });
};
