import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import React from 'react';
import { ChatRoomList } from '../../schema/chat-room-schema';
import { chatRoomStoreMethods } from '../store/use-chat-room-store';
import { chatRoomListQueryOption } from './options/fetch-chat-room-list-option';
/**
 * 채팅방 목록 조회 훅
 * @param props
 * @returns
 */
export const useFetchChatRoomListQuery = (
  props?: UseQueryOptions<ChatRoomList>
) => {
  const result = useQuery<ChatRoomList>({
    ...chatRoomListQueryOption,
    staleTime: Infinity,
    gcTime: Infinity,
    throwOnError: (err) => {
      console.log('채팅방 목록 조회 오류 err :', err);
      return false;
    },
    ...props
  });
  // 채팅방 목록이 로드되면 스토어에 저장
  React.useEffect(() => {
    if (result.data) {
      chatRoomStoreMethods.setRooms(result.data);
    }
  }, [result.isSuccess]);
  return result;
};
