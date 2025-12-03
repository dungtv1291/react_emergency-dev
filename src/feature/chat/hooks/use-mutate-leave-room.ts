import { useMutateInsertSupabaseSendChatMessage } from '../state/mutate/use-mutate-insert-supabase-send-chat-message';
import { useMutatePostServerLeaveRoom } from '../state/mutate/use-mutate-post-server-leave-rooom';
import { useMutatePostServerSendChatMessage } from '../state/mutate/use-mutate-post-server-send-chat-message';
import { useMutateUpsertSupabaseChatMember } from '../state/mutate/use-mutate-upsert-supabase-chat-member';
import { useChatMessageStore } from '../state/store/use-chat-message-store';

import { useGlobalAuthStore } from '@/global-state/store/use-global-auth-store';
import { CHAT_MEMBER_STATUS } from '../const/const-chat-member';
import { CHAT_MESSAGE_TYPE } from '../const/const-chat-message';
import { ChatRoom } from '../schema/chat-room-schema';
import { SupabaseChatMember } from '../schema/supabase-chat-member-schema';
import { supabaseChatMessageSchema } from '../schema/supabase-chat-message-schema';
import { chatRoomStoreMethods } from '../state/store/use-chat-room-store';
import { useChatSidebarStore } from '../state/store/use-chat-sidebar-store';

export const useMutateLeaveRoom = () => {
  const userInfo = useGlobalAuthStore((state) => state.userInfo);
  const { open: openChatSidebar } = useChatSidebarStore();
  const { clearMessages } = useChatMessageStore();
  const { mutate: leaveRoom } = useMutatePostServerLeaveRoom();
  const { mutate: upsertSupabaseChatMember } =
    useMutateUpsertSupabaseChatMember();
  const { mutate: sendMessage } = useMutatePostServerSendChatMessage();
  const { mutate: insertMessage } = useMutateInsertSupabaseSendChatMessage();
  //채팅 나가기 api 요청 ->  supabase 채팅 멤버 INACTIVE로 upsert -> 채팅 시스템 메시지 전송 -> store에서 방 삭제
  // 채팅 사이드바 열기
  // 채팅 메시지 삭제

  const handleLeaveRoom = (chatRoom: ChatRoom) => {
    leaveRoom(chatRoom.roomId, {
      onSuccess: () => {
        const mber_id = chatRoom.members.find(
          (member) => member.mberId === userInfo?.uniqId
        )?.mberId;

        if (!mber_id) {
          return;
        }
        const list: SupabaseChatMember = {
          room_id: chatRoom.roomId,
          mber_id,
          status: CHAT_MEMBER_STATUS.INACTIVE,
          last_entry_time: new Date().toISOString(), //@todo 물어보기
          first_entry_time: null
        };

        upsertSupabaseChatMember(list, {
          onSuccess: () => {
            const targetMember = chatRoom.members.find(
              (member) => member.mberId === mber_id
            );
            if (!targetMember) {
              return;
            }
            sendMessage(
              {
                roomId: chatRoom.roomId,
                message: `${targetMember.mberNm}님이 채팅방을 나갔습니다.`,
                messageType: CHAT_MESSAGE_TYPE.SYSTEM
              },
              {
                onSuccess: (data) => {
                  const message = {
                    room_id: chatRoom.roomId,
                    msg_id: data.result.chatMessage.msgId,
                    sender_id: data.result.chatMessage.senderId,
                    msg_type: CHAT_MESSAGE_TYPE.SYSTEM,
                    created_at: data.result.chatMessage.createdAt
                  };
                  const validatedData =
                    supabaseChatMessageSchema.parse(message);
                  insertMessage(validatedData);
                  chatRoomStoreMethods.setCurrentRoomId(null);
                  openChatSidebar();
                  chatRoomStoreMethods.removeRoom(
                    chatRoom.roomId,
                    chatRoom.roomType
                  );
                  clearMessages(chatRoom.roomId);
                }
              }
            );
          }
        });
      }
    });
  };

  return { handleLeaveRoom };
};
