import { useQuery } from '@tanstack/react-query';
import { chatUnreadByRoomIdQueryOption } from './options/fetch-chat-unread-byRoomId-option';

export const useFetchChatUnreadByRoomId = (roomId: string) => {
  return useQuery({
    ...chatUnreadByRoomIdQueryOption(roomId),
    staleTime: 0,
    gcTime: 0,
    throwOnError: (err) => {
      console.log('fetch chat unread by roomId error:', err);
      return true;
    },
    enabled: !!roomId
  });
};
