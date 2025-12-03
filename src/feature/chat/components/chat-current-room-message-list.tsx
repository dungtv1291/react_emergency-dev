import { useGlobalAuthStore } from '@/global-state/store/use-global-auth-store';
import { Loader2 } from 'lucide-react';

import React, { useEffect, useLayoutEffect, useRef } from 'react';

import { useIntersectionObserver } from '@/feature/chat/hooks/use-intersection-observer';
import { ChatMessage } from '@/feature/chat/schema/chat-message-schema';
import { useFetchChatMessageListQuery } from '@/feature/chat/state/query/use-infinity-fetch-chat-message-list';
import { useChatMessageStore } from '@/feature/chat/state/store/use-chat-message-store';
import { createMutateKey } from '@/tanstack-query-key/mutatekey-factory';
import { useIsMutating } from '@tanstack/react-query';
import { CHAT_MESSAGE_TYPE } from '../const/const-chat-message';
import { useFetchChatRoomFileList } from '../state/query/use-fetch-chat-room-file-list';
import { ChatCurrentFileMessage } from './chat-current-file-message';
import { ChatCurrentRoomMessageNotification } from './chat-current-room-message-notification';
import { ChatCurrentRoomSystemMessage } from './chat-current-room-system-message';
import { ChatCurrentTextMessage } from './chat-current-room-text-message';
import { ChatFileUploadSkeleton } from './chat-file-upload-skeleton';
import { useMutatePostServerReadRoom } from '../state/mutate/use-mutate-post-server-read-rooom';
import { chatRoomStoreMethods } from '../state/store/use-chat-room-store';

interface ChatCurrentRoomMessageListProps {
  currentRoomId: string | null;
}

export const ChatCurrentRoomMessageList = ({
  currentRoomId
}: ChatCurrentRoomMessageListProps) => {
  const { isLoading, isFetching, loadPreviousMessages, hasPreviousMessages } =
    useFetchChatMessageListQuery({ currentRoomId });
  const { isLoadingFileList } = useFetchChatRoomFileList({
    currentRoomId
  });

  //  mark as read
  const { mutate: readRoom } = useMutatePostServerReadRoom();
  useEffect(() => {
    if (currentRoomId) {
      const currentRoom = chatRoomStoreMethods.getRoomById(currentRoomId);
      if (currentRoom && currentRoom.unreadMessageCount > 0) {
        readRoom(currentRoomId, {
          onSuccess: () => {
            chatRoomStoreMethods.updateRoom(currentRoomId, {
              unreadMessageCount: 0
            });
          }
        });
      }
    }
  }, [currentRoomId]);

  const userInfo = useGlobalAuthStore((state) => state.userInfo);
  const messageMap = useChatMessageStore((state) => state.messageMap);
  const messages = currentRoomId
    ? messageMap[currentRoomId]?.messages || []
    : [];

  const containerRef = useRef<HTMLDivElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  // 상단 요소의 가시성 감지 - rootMargin을 키워서 좀 더 미리 감지하도록 설정
  const { isInView, intersectionObserverRef } = useIntersectionObserver({});
  const prevRoomId = useRef<string | null>(null);

  const [prevHeight, setPrevHeight] = React.useState(0);
  const [showNewMessageNotification, setShowNewMessageNotification] =
    React.useState<ChatMessage | null>(null);
  const isAtBottomRef = React.useRef(true);

  const prevMessagesLengthRef = React.useRef(messages.length);

  const isMutateingFiles = useIsMutating({
    mutationKey: createMutateKey.chat.sendFilesMessage(),
    status: 'pending',
    exact: true
  });

  const handleScrollToBottom = React.useCallback(
    (behavior: 'smooth' | 'instant' = 'smooth') => {
      if (scrollRef.current) {
        scrollRef.current.scrollIntoView({ behavior, block: 'end' });
      }
      setShowNewMessageNotification(null);
    },
    []
  );

  const handleScroll = React.useCallback(() => {
    if (containerRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = containerRef.current;
      const atBottom = scrollHeight - scrollTop - clientHeight < 50;
      isAtBottomRef.current = atBottom;
      if (atBottom) {
        setShowNewMessageNotification(null);
      }
    }
  }, []);

  // 이전 메시지 로딩을 위한 useEffect
  useEffect(() => {
    if (isInView && containerRef.current) {
      setPrevHeight(containerRef.current.scrollHeight);
      loadPreviousMessages();
    }
  }, [isInView, loadPreviousMessages]);

  // 스크롤 로직을 통합 관리하는 useLayoutEffect
  useLayoutEffect(() => {
    if (!containerRef.current || !scrollRef.current || !currentRoomId) return;

    const isNewRoom = currentRoomId !== prevRoomId.current;

    // Case 1: 채팅방 변경
    if (isNewRoom && !isLoading && messages.length > 0) {
      prevRoomId.current = currentRoomId;
      isAtBottomRef.current = true;
      prevMessagesLengthRef.current = messages.length;
      setTimeout(() => {
        handleScrollToBottom('instant');
      }, 100);
      return;
    }

    const isPrepending = isInView;
    const isAppending = messages.length > prevMessagesLengthRef.current;

    // Case 2: 이전 메시지 로드 (스크롤 위로)
    if (isPrepending) {
      containerRef.current.scrollTop =
        containerRef.current.scrollHeight - prevHeight;
      prevMessagesLengthRef.current = messages.length;
      return;
    }

    // Case 3: 새 메시지 도착
    if (isAppending) {
      const lastMessage = messages[messages.length - 1];
      if (!lastMessage) return;

      const isMyMessage = lastMessage.senderId === userInfo?.uniqId;

      if (isMyMessage) {
        handleScrollToBottom('smooth');
      } else {
        // 다른 유저의 메시지 또는 시스템 메시지
        if (isAtBottomRef.current) {
          handleScrollToBottom('smooth');
        } else {
          setShowNewMessageNotification(lastMessage);
        }
      }
    }

    prevMessagesLengthRef.current = messages.length;
  }, [
    messages,
    currentRoomId,
    handleScrollToBottom,
    isInView,
    prevHeight,
    userInfo?.uniqId,
    isLoading
  ]);

  // 초기 로딩 상태
  if (isLoading || isLoadingFileList) {
    return (
      <div className='min-h-[calc(100dvh-13rem)] flex items-center justify-center'>
        <Loader2 className='h-8 w-8 animate-spin text-primary' />
      </div>
    );
  }

  return (
    <div className='relative'>
      <div
        onScroll={handleScroll}
        onContextMenu={(e) => e.preventDefault()}
        className='h-[calc(100dvh-13rem)] overflow-y-auto custom-scrollbar'
        ref={containerRef}>
        {/* 무한 스크롤 관찰 요소 (상단) - 크기를 키워서 더 쉽게 감지되도록 함 */}

        <div
          className='flex flex-col items-start gap-1 pr-3 py-3'
          ref={scrollRef}>
          {hasPreviousMessages && (
            <div
              ref={intersectionObserverRef}
              className='py-2 w-full flex justify-center h-10'>
              <div className='h-10 w-10'></div>
              {isFetching && (
                <Loader2 className='h-5 w-5 animate-spin text-muted-foreground' />
              )}
            </div>
          )}
          {messages.map((message, index) => {
            const isCurrentUser = message.senderId === userInfo?.uniqId;
            const isLastBottom = index === messages.length - 1;
            if (message.messageType === CHAT_MESSAGE_TYPE.SYSTEM) {
              return (
                <React.Fragment key={message.msgId}>
                  <ChatCurrentRoomSystemMessage message={message} />
                  {isLastBottom && Boolean(isMutateingFiles) && (
                    <ChatFileUploadSkeleton />
                  )}
                </React.Fragment>
              );
            }
            if (message.messageType === CHAT_MESSAGE_TYPE.FILE) {
              return (
                <React.Fragment key={message.msgId}>
                  <ChatCurrentFileMessage
                    message={message}
                    isCurrentUser={isCurrentUser}
                  />
                  {isLastBottom && Boolean(isMutateingFiles) && (
                    <ChatFileUploadSkeleton />
                  )}
                </React.Fragment>
              );
            }
            if (message.messageType === CHAT_MESSAGE_TYPE.TEXT) {
              return (
                <React.Fragment key={message.msgId}>
                  <ChatCurrentTextMessage
                    isCurrentUser={isCurrentUser}
                    message={message}
                  />
                  {isLastBottom && Boolean(isMutateingFiles) && (
                    <ChatFileUploadSkeleton />
                  )}
                </React.Fragment>
              );
            }
          })}
          {/* 메시지 리스트의 맨 아래를 참조하기 위한 요소 */}
          {/* <span ref={bottomRef} /> */}
        </div>
        {/* <ScrollBar className='bg-[#404040] ml-2' /> */}

        {/* 새 메시지 알림 */}
        {showNewMessageNotification && (
          <ChatCurrentRoomMessageNotification
            handleScrollToBottom={handleScrollToBottom}
            notificationMessage={showNewMessageNotification}
          />
        )}
      </div>
    </div>
  );
};
