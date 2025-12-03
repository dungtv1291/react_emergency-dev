import { CHAT_MEMBER_STATUS } from '@/feature/chat/const/const-chat-member';
import { ROOM_TYPE } from '@/feature/chat/const/const-chat-room';
import { SupabaseChatMemberList } from '@/feature/chat/schema/supabase-chat-member-schema';
import { useMutateInsertSupabaseChatMember } from '@/feature/chat/state/mutate/use-mutate-insert-supabase-chat-member';
import { useMutateInsertSupabaseChatRoom } from '@/feature/chat/state/mutate/use-mutate-insert-supabase-chat-room';
import { useMutatePostCreateTransferChat } from '@/feature/chat/state/mutate/use-mutate-post-create-transfer-chat';
import { chatRoomQueryOption } from '@/feature/chat/state/query/options/fetch-chat-room-option';
import {
  chatRoomStoreMethods,
  useChatRoomStore
} from '@/feature/chat/state/store/use-chat-room-store';
import { setGlobalChatSheetOpen } from '@/feature/chat/state/store/use-chat-sheet-store';
import { useChatSidebarStore } from '@/feature/chat/state/store/use-chat-sidebar-store';
import { useGlobalAuthStore } from '@/global-state/store/use-global-auth-store.ts';
import { closeGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import { useQueryClient } from '@tanstack/react-query';

export const useTransferChatMutation = ({
  dialogId
}: {
  dialogId?: string;
}) => {
  const queryClient = useQueryClient();
  const userInfo = useGlobalAuthStore((state) => state.userInfo);
  const { close: closeChatSidebar } = useChatSidebarStore();
  const {
    mutate: mutateCreateTransferChat,
    isPending: isPendingCreateTransferChat
  } = useMutatePostCreateTransferChat();
  const { mutate: mutateInsertSupabaseChatMember } =
    useMutateInsertSupabaseChatMember();
  const { mutate: mutateInsertSupabaseChatRoom } =
    useMutateInsertSupabaseChatRoom();
  const onCreateTransferChatRoom = (chatRoomData: {
    roomName: string;
    hospitalId: string;
    transferPatientId: string;
  }) => {
    // 1. 채팅방 생성 API 호출
    mutateCreateTransferChat(chatRoomData, {
      onSuccess(data) {
        const hasRoom = useChatRoomStore
          .getState()
          .getRoomById(data.result.chatRoom.roomId);

        if (hasRoom) {
          chatRoomStoreMethods.setCurrentRoomId(hasRoom.roomId);

          setGlobalChatSheetOpen();
          closeChatSidebar();
          closeGlobalDialog(dialogId);

          return;
        }
        // 2. 채팅방 supabase에 insert
        mutateInsertSupabaseChatRoom(
          {
            room_id: data.result.chatRoom.roomId,
            room_type: ROOM_TYPE.TRANSFER
          },
          {
            onSuccess: () => {
              const meList: SupabaseChatMemberList = [];
              const supabaseChatMemberList: SupabaseChatMemberList = [];
              const me = data.result.chatRoom.members.find(
                (f) => f.mberId === userInfo?.uniqId
              );
              // 나부터 넣어줘
              console.log('me', me);
              if (me) {
                meList.push({
                  room_id: data.result.chatRoom.roomId,
                  mber_id: me.mberId,
                  status: CHAT_MEMBER_STATUS.ACTIVE,
                  last_entry_time: me.lastEntryTime,
                  first_entry_time: me.firstEntryTime
                });
              }
              mutateInsertSupabaseChatMember(meList, {
                onSuccess: () => {
                  data.result.chatRoom.members
                    .filter((f) => f.mberId !== userInfo?.uniqId)
                    .forEach((member) => {
                      supabaseChatMemberList.push({
                        room_id: data.result.chatRoom.roomId,
                        mber_id: member.mberId,
                        status: CHAT_MEMBER_STATUS.ACTIVE,
                        last_entry_time: member.lastEntryTime,
                        first_entry_time: member.firstEntryTime
                      });
                    });
                  // 3. 채팅방 멤버 supabase에 insert
                  mutateInsertSupabaseChatMember(supabaseChatMemberList, {
                    onSuccess: async () => {
                      const hasRoom = chatRoomStoreMethods.getRoomById(
                        data.result.chatRoom.roomId
                      );
                      if (!hasRoom) {
                        // 4. 채팅방 추가
                        const targetRoom = await queryClient.fetchQuery({
                          ...chatRoomQueryOption(data.result.chatRoom.roomId)
                        });

                        chatRoomStoreMethods.addRoom(targetRoom);
                        chatRoomStoreMethods.setCurrentRoomId(
                          targetRoom.roomId
                        );
                      } else {
                        // 5. 채팅방 설정

                        chatRoomStoreMethods.setCurrentRoomId(hasRoom.roomId);
                      }

                      setGlobalChatSheetOpen();
                      closeChatSidebar();
                      closeGlobalDialog(dialogId);
                    }
                  });
                }
              });
            }
          }
        );
      }
    });
  };
  return {
    onCreateTransferChatRoom,
    isPendingCreateTransferChat
  };
};
