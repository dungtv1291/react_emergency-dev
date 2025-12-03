import { useQuery } from '@tanstack/react-query';
import { chatMemberByRoomIdQueryOption } from './options/fetch-chat-member-byRoomId-option copy';

export const useFetchChatMembersByRoomId = (roomId: string) => {
  return useQuery({
    ...chatMemberByRoomIdQueryOption(roomId),
    staleTime: 0,
    gcTime: 0,
    throwOnError: (err) => {
      console.log('채팅 멤버 조회 오류 err :', err);
      return true;
    }
  });
};
