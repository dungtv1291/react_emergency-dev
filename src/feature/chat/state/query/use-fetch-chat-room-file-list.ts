import { useQuery } from '@tanstack/react-query';
import React from 'react';
// import { ChatMessage } from '../../schema/chat-message-schema';
import { useChatMessageStore } from '../store/use-chat-message-store';
import { chatRoomFileListQueryOption } from './options/fetch-chat-room-file-list-option';

export const useFetchChatRoomFileList = ({
  currentRoomId
}: {
  currentRoomId: string | null;
}) => {
  const {
    isLoading: isLoadingFileList,
    isError: isErrorFileList,
    data: fileList,
    isSuccess: isSuccessFileList
  } = useQuery({
    ...chatRoomFileListQueryOption(currentRoomId),
    enabled: !!currentRoomId,
    throwOnError: (err) => {
      console.log('채팅 방 파일 목록 조회 오류 err :', err);
      return false;
    },
    staleTime: Infinity,
    gcTime: Infinity
  });

  React.useEffect(() => {
    if (isSuccessFileList && currentRoomId && !isLoadingFileList && fileList) {
      if (fileList.some((msg) => msg.roomId !== currentRoomId)) return; // make sure that all fileList items have roomId matching currentRoomId
      if (fileList.length > 0) {
        useChatMessageStore
          .getState()
          .setFileMessages(currentRoomId, fileList);
      }
    }
  }, [fileList, currentRoomId, isLoadingFileList, isSuccessFileList]);
  return {
    isLoadingFileList,
    isErrorFileList
  };
};
