import { useMutation } from '@tanstack/react-query';
import { chatSupabaseRoomService } from '../../service/chat-supabase-service';
/**
 * @description
 * @채팅방을 생성해서
 * @supabase에 insert해야
 * @메시지 전송이 가능함
 * @returns
 */
export const useMutateInsertSupabaseChatRoom = () => {
  return useMutation({
    mutationFn: chatSupabaseRoomService.createRoom,
    onError: (error) => {
      console.error('supabase채팅방 생성 오류 : ', error);
    }
  });
};
