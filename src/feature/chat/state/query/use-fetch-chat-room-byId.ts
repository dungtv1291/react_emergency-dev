import { useQuery } from '@tanstack/react-query';
import { chatRoomQueryOption } from './options/fetch-chat-room-option';

export const useFetchChatRoomById = (roomId: string) => {
  return useQuery({
    ...chatRoomQueryOption(roomId),
    staleTime: 0,
    gcTime: 0,
    throwOnError: (err) => {
      console.log('채팅방 조회 오류 err :', err);
      return true;
    },
    enabled: !!roomId
  });
};
