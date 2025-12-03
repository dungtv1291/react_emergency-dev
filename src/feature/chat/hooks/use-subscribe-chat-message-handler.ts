import { QueryClient } from '@tanstack/react-query';
import { chatMessageQueryOption } from '../state/query/options/fetch-chat-message-option';
import { chatRoomQueryOption } from '../state/query/options/fetch-chat-room-option';

import { useGlobalAuthStore } from '@/global-state/store/use-global-auth-store';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';
import { toast } from 'sonner';
import { CHAT_MESSAGE_TYPE } from '../const/const-chat-message';
import { ChatMessage } from '../schema/chat-message-schema';
import { ChatRoom } from '../schema/chat-room-schema';
import { useChatMessageStore } from '../state/store/use-chat-message-store';
import { chatRoomStoreMethods } from '../state/store/use-chat-room-store';
import { setGlobalChatSheetOpen } from '../state/store/use-chat-sheet-store';
import { useChatSidebarStore } from '../state/store/use-chat-sidebar-store';
import { chatUnreadByRoomIdQueryOption } from '../state/query/options/fetch-chat-unread-byRoomId-option';
interface UseSubscribeChatMessageHandlerProps {
  queryClient: QueryClient;
}

export const useSubscribeChatMessageHandler = ({
  queryClient
}: UseSubscribeChatMessageHandlerProps) => {
  const { appendMessage } = useChatMessageStore();
  const { close: closeChatSidebar, isOpen } = useChatSidebarStore();
  const userInfo = useGlobalAuthStore((state) => state.userInfo);

  // 새로운 채팅방 생성 및 처리
  const handleNewChatRoom = async (message: ChatMessage, messageId: string) => {
    const targetRoom = await queryClient.fetchQuery({
      ...chatRoomQueryOption(message.roomId)
    });
    if (!targetRoom) return;

    chatRoomStoreMethods.addRoom(targetRoom);

    // 메시지 추가
    appendMessage(targetRoom.roomId, message);

    // 캐시 정리
    queryClient.removeQueries({
      queryKey: createQueryKey.chat.roomById(targetRoom.roomId)
    });
    queryClient.removeQueries({
      queryKey: createQueryKey.chat.messageById(messageId)
    });

    // 시스템 메시지가 아닌 경우 알림 표시
    if (message.messageType !== CHAT_MESSAGE_TYPE.SYSTEM) {
      showNewChatRoomNotification(
        message,
        targetRoom.roomId,
        targetRoom.roomType
      );
    }
  };

  // 새 채팅방 알림 표시
  const showNewChatRoomNotification = (
    message: ChatMessage,
    roomId: string,
    roomType: string
  ) => {
    const subject = message.hospitalNm ?? message.prmdNm;

    toast.info(
      `${subject}에서 ${roomType === 'NORMAL' ? '일반 채팅' : '전원 채팅'}이`,
      {
        closeButton: true,
        description: '메세지가 도착했습니다.',
        icon: '💬',
        className:
          'group-[.toaster]:border-2 group-[.toaster]:!border-white group-[.toaster]:[&>button[data-action]]:h-fit group-[.toaster]:[&>button[data-action]]:py-[6px] group-[.toaster]:[&>button[data-action]]:px-3 group-[.toaster]:[&>button[data-action]]:text-[#D5D5D5] group-[.toaster]:[&>button[data-action]]:text-base group-[.toaster]:[&>button[data-action]]:bg-[#505053] group-[.toaster]:[&>button[data-action]]:rounded-[6px] group-[.toaster]:[&>div]:text-[16px] group-[.toaster]:[&>[data-icon]]:text-2xl group-[.toaster]:[&>[data-icon]]:mr-4 group-[.toaster]:[&_[data-description]]:text-[#969696] group-[.toaster]:[&_[data-description]]:font-bold',
        action: {
          label: '확인하기',
          onClick: () => {
            setGlobalChatSheetOpen();
            closeChatSidebar();
            chatRoomStoreMethods.setCurrentRoomId(roomId);
          }
        }
      }
    );
  };

  // 시스템 메시지 처리
  const handleSystemMessage = async (
    message: ChatMessage,
    hasRoom: ChatRoom
  ) => {
    const updatedRoom = await queryClient.fetchQuery({
      ...chatRoomQueryOption(message.roomId)
    });

    if (!updatedRoom) return;

    chatRoomStoreMethods.updateRoom(hasRoom.roomId, {
      members: updatedRoom.members,
      unreadMessageCount: updatedRoom.unreadMessageCount,
      lastMessage: updatedRoom.lastMessage,
      lastMessageAt: updatedRoom.lastMessageAt
    });

    // 채팅방 캐시 제거
    queryClient.removeQueries({
      queryKey: createQueryKey.chat.roomById(updatedRoom.roomId)
    });
  };

  // 일반 메시지 처리
  const handleRegularMessage = (message: ChatMessage, hasRoom: ChatRoom) => {
    chatRoomStoreMethods.updateRoom(hasRoom.roomId, {
      lastMessage: message.message,
      lastMessageAt: message.createdAt
    });
  };

  // 기존 채팅방 메시지 알림 표시
  const showExistingChatRoomNotification = (
    message: ChatMessage,
    hasRoom: ChatRoom
  ) => {
    if (userInfo?.uniqId === message.senderId) return;

    const inHereTargetRoom = chatRoomStoreMethods.getCurrentRoom();
    if (inHereTargetRoom?.roomId === hasRoom.roomId || !isOpen) return;

    const subject = message.hospitalNm ?? message.prmdNm;
    toast.info(`${subject}에서 `, {
      closeButton: true,
      description: `${hasRoom.roomType === 'NORMAL' ? '일반채팅이' : '전원채팅이'} 도착했습니다.`,
      icon: '💬',
      className:
        'group-[.toaster]:border-2 group-[.toaster]:!border-white group-[.toaster]:[&>button[data-action]]:h-fit group-[.toaster]:[&>button[data-action]]:py-[6px] group-[.toaster]:[&>button[data-action]]:px-3 group-[.toaster]:[&>button[data-action]]:text-[#D5D5D5] group-[.toaster]:[&>button[data-action]]:text-base group-[.toaster]:[&>button[data-action]]:bg-[#505053] group-[.toaster]:[&>button[data-action]]:rounded-[6px] group-[.toaster]:[&>div]:text-[16px] group-[.toaster]:[&>[data-icon]]:text-2xl group-[.toaster]:[&>[data-icon]]:mr-4 group-[.toaster]:[&_[data-description]]:text-[#969696] group-[.toaster]:[&_[data-description]]:font-bold',
      action: {
        label: '확인하기',
        onClick: () => {
          setGlobalChatSheetOpen();
          closeChatSidebar();
          chatRoomStoreMethods.setCurrentRoomId(hasRoom.roomId);
        }
      }
    });
  };

  // 기존 채팅방 메시지 처리
  const handleExistingChatRoom = async (
    message: ChatMessage,
    hasRoom: ChatRoom
  ) => {
    // 메시지 추가
    appendMessage(hasRoom.roomId, message);

    // 메시지 타입에 따른 처리
    if (message.messageType === CHAT_MESSAGE_TYPE.SYSTEM) {
      await handleSystemMessage(message, hasRoom);
    } else {
      handleRegularMessage(message, hasRoom);
    }

    // 알림 표시
    showExistingChatRoomNotification(message, hasRoom);
  };

  // 메인 핸들러 함수
  const handleChatMessageById = async (messageId: string) => {
    const message = await queryClient.fetchQuery({
      ...chatMessageQueryOption(messageId)
    });

    const hasRoom = chatRoomStoreMethods.getRoomById(message.roomId);

    if (!hasRoom) {
      // 새로운 채팅방 처리
      await handleNewChatRoom(message, messageId);
    } else {
      // 기존 채팅방 처리
      await handleExistingChatRoom(message, hasRoom);
    }

    // 메시지 캐시 제거
    queryClient.removeQueries({
      queryKey: createQueryKey.chat.messageById(messageId)
    });
  };

  // update unread message count
  const handleChatMessageUnread = async (senderId: string, roomId: string) => {
    // If the user is the sender or is currently in the room, no need to update unread count
    const roomById = chatRoomStoreMethods.getRoomById(roomId);
    const currentRoomId = chatRoomStoreMethods.getCurrentRoomId();
    if (userInfo?.uniqId === senderId || !roomById || currentRoomId === roomId)
      return;
    // Fetch the number of unread messages for the room (roomId)
    const unreadData = await queryClient.fetchQuery({
      ...chatUnreadByRoomIdQueryOption(roomId)
    });
    // If there are unread messages, update the unread message count
    if (!!unreadData && unreadData > 0) {
      chatRoomStoreMethods.updateRoom(roomId, {
        unreadMessageCount: unreadData
      });
    }
  };

  return {
    handleChatMessageById,
    handleChatMessageUnread
  };
};
