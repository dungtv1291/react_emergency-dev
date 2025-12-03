import { Button } from '@/components/ui/button';
import { CHAT_MEMBER_STATUS } from '@/feature/chat/const/const-chat-member';
import { CHAT_MESSAGE_TYPE } from '@/feature/chat/const/const-chat-message';
import { MemberSchema } from '@/feature/chat/schema/chat-member-invitation-schema';
import { SupabaseChatMemberList } from '@/feature/chat/schema/supabase-chat-member-schema';
import { supabaseChatMessageSchema } from '@/feature/chat/schema/supabase-chat-message-schema';
import { useMutateInsertSupabaseChatMember } from '@/feature/chat/state/mutate/use-mutate-insert-supabase-chat-member';
import { useMutateInsertSupabaseSendChatMessage } from '@/feature/chat/state/mutate/use-mutate-insert-supabase-send-chat-message';
import { useMutatePostServerInviteMembers } from '@/feature/chat/state/mutate/use-mutate-post-server-invite-members';
import { useMutatePostServerSendChatMessage } from '@/feature/chat/state/mutate/use-mutate-post-server-send-chat-message';
import { closeGlobalDialog } from '@/global-state/store/use-global-dialog-store';
interface SendButtonProps {
  selectMembers: MemberSchema[];
  roomId: string;
  dialogId: string;
}
export const SendButton = ({
  selectMembers,
  roomId,
  dialogId
}: SendButtonProps) => {
  const { mutate: inviteMembers, isPending } =
    useMutatePostServerInviteMembers();
  const { mutate: insertSupabaseChatMember } =
    useMutateInsertSupabaseChatMember();
  const { mutate: sendMessage } = useMutatePostServerSendChatMessage();
  const { mutate: insertMessage } = useMutateInsertSupabaseSendChatMessage();

  return (
    <Button
      className='bg-[#9c2024] dark:text-gray-300 w-20 ml-auto h-8 hover:bg-red-800'
      type='button'
      disabled={isPending}
      onClick={() => {
        if (selectMembers.length === 0) {
          return closeGlobalDialog(dialogId);
        }
        inviteMembers(
          {
            roomId,
            mberIdList: selectMembers.map((member) => member.mberId)
          },
          {
            onSuccess(data) {
              const supabaseChatMemberList: SupabaseChatMemberList = [];
              data.forEach((member) => {
                // data에 받아온 데이터에서 member.mberNm이 null임
                supabaseChatMemberList.push({
                  room_id: roomId,
                  mber_id: member.mberId,
                  status: CHAT_MEMBER_STATUS.ACTIVE,
                  last_entry_time: member.lastEntryTime,
                  first_entry_time: member.firstEntryTime
                });
              });
              insertSupabaseChatMember(supabaseChatMemberList, {
                onSuccess: () => {
                  sendMessage(
                    {
                      roomId,
                      message: `${data.map((member) => member.mberNm).join(', ')}님이 초대되었습니다.`,
                      messageType: CHAT_MESSAGE_TYPE.SYSTEM
                    },
                    {
                      onSuccess: (data) => {
                        const message = {
                          room_id: roomId,
                          msg_id: data.result.chatMessage.msgId,
                          sender_id: data.result.chatMessage.senderId,
                          msg_type: CHAT_MESSAGE_TYPE.SYSTEM,
                          created_at: data.result.chatMessage.createdAt
                        };
                        const validatedData =
                          supabaseChatMessageSchema.parse(message);
                        insertMessage(validatedData);
                        closeGlobalDialog(dialogId);
                      }
                    }
                  );
                }
              });
            }
          }
        );
      }}>
      선택완료
    </Button>
  );
};
