import { useQuery } from '@tanstack/react-query';
import { chatMessageQueryOption } from './options/fetch-chat-message-option';

export const useFetchChatMessageById = (messageId: string) => {
  return useQuery({
    ...chatMessageQueryOption(messageId),
    staleTime: 0,
    gcTime: 0,
    throwOnError: (err) => {
      console.log('채팅 메시지 조회 오류 err :', err);
      return true;
    }
  });
};
