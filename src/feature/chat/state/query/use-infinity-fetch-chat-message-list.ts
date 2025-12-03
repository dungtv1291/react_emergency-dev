import { authFetch } from '@/api/authService';
import { CHAT_API_URL } from '@/routes/constant';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';
import { useInfiniteQuery } from '@tanstack/react-query';
import React from 'react';
import { ChatMessage } from '../../schema/chat-message-schema';
import { sortMessagesByCreatedAt } from '../../utils/sort';
import { useChatMessageStore } from '../store/use-chat-message-store';

export const useFetchChatMessageListQuery = ({
  currentRoomId
}: {
  currentRoomId: string | null;
}) => {
  // 현재 룸의 메시지 리스트 가져오기

  // useInfiniteQuery 사용
  const result = useInfiniteQuery<ChatMessage[]>({
    queryKey: currentRoomId
      ? createQueryKey.chat.messageList(currentRoomId)
      : [],
    queryFn: async ({ pageParam }) => {
      try {
        if (!currentRoomId) return [];
        // API 엔드포인트 구성
        const searchParams = new URLSearchParams({
          roomId: currentRoomId
        });

        // pageParam이 있으면 (이전 메시지 로드) before 파라미터 추가
        if (pageParam && pageParam !== null) {
          searchParams.append('beforeCreatedAt', String(pageParam));
          searchParams.append('limit', '10');
        }

        const url = `${CHAT_API_URL}/message?${searchParams.toString()}`;

        const res = await authFetch(url, { method: 'GET' });

        return Array.isArray(res) ? (res as ChatMessage[]) : [];
      } catch (error) {
        console.error('메시지 로드 중 오류 발생:', error);
        throw error;
      }
    },
    initialPageParam: null,
    getNextPageParam: (lastPage) => {
      // 마지막 페이지가 비어있으면 더 이상 불러올 데이터 없음
      if (!lastPage || lastPage.length === 0) return undefined;

      // 마지막 페이지의 첫 번째(가장 오래된) 메시지의 createdAt 반환
      return lastPage[lastPage.length - 1]?.createdAt;
    },
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    refetchInterval: false,
    refetchIntervalInBackground: false,
    enabled: !!currentRoomId,
    // 캐싱 설정
    staleTime: Infinity,
    gcTime: Infinity
  });

  React.useEffect(() => {
    if (
      result.data?.pages &&
      result.data.pages.length > 0 &&
      currentRoomId &&
      !result.isLoading
    ) {
      const newMessages = result.data?.pages.flatMap((page) => page) || [];

      try {
        // 현재 메시지 가져오기 - 안전하게 접근
        const currentMessages =
          useChatMessageStore.getState().getMessages(currentRoomId).messages ||
          [];
        const messageIds = new Set(
          currentMessages.map((msg: ChatMessage) => msg.msgId)
        );

        // 중복되지 않는 새 메시지만 필터링
        const uniqueNewMessages = newMessages.filter(
          (msg: ChatMessage) => !messageIds.has(msg.msgId)
        );

        if (uniqueNewMessages.length > 0) {
          // 모든 메시지를 합치고 createdAt 기준으로 정렬
          const allMessages = [...uniqueNewMessages, ...currentMessages];

          const sortedMessages = sortMessagesByCreatedAt(allMessages);

          // 정렬된 메시지로 상태 업데이트

          useChatMessageStore
            .getState()
            .setMessages(currentRoomId, sortedMessages);
        }
      } catch (error) {
        console.error('메시지 업데이트 중 오류 발생:', error);
      }
    }
  }, [result.data?.pages, currentRoomId, result.isLoading]);
  return {
    isRefetching: result.isRefetching,
    // messages: result.data?.pages.flatMap((page) => page) || [],
    isLoading: result.isLoading,
    // 이전 메시지 로드 중이면 true (추가 로딩)
    isLoadingPreviousMessages: result.isFetchingNextPage,
    // 이전 메시지 로드 함수
    loadPreviousMessages: result.fetchNextPage,
    // 더 이전 메시지가 있는지 여부
    hasPreviousMessages: result.hasNextPage,
    isFetching: result.isFetching
  };
};
