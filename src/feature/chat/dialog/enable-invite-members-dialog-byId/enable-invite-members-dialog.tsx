import { Skeleton } from '@/components/ui/skeleton';
import { useFetchChatEnableInvitationMemberByRoomId } from '@/feature/chat/state/query/use-fetch-chat-enable-invitation-member-byRoomId';
import { GlobalDialogProps } from '@/global-state/types/global-dialog';
import { ColumnDef } from '@tanstack/react-table';
import React from 'react';
import {
  ChatMemberInvitationFlattenedSchema,
  chatMemberInvitationResponseSchema,
  transformToFlattenedStructure
} from '../../schema/chat-member-invitation-schema';
import { chatRoomSchema } from '../../schema/chat-room-schema';
import { useChatRoomStore } from '../../state/store/use-chat-room-store';
import { EnableInviteMembersContainer } from './enable-invite-data-table/components/enable-invite-members-container';
import { enableInviteColumnDef } from './enable-invite-data-table/enable-invite-column-def';
import { EnableInviteDataTable } from './enable-invite-data-table/enable-invite-data-table';

interface EnableInviteMembersDialogByIdProps extends GlobalDialogProps {
  roomId: string;
}
export const EnableInviteMembersDialogById = ({
  roomId,
  id: dialogId
}: EnableInviteMembersDialogByIdProps) => {
  // @todo 채팅방 초대 API 해당 방에 초대된 유저가 있다면 그 유저 제외하고 초대 가능한 유저 조회로 바꿀 수 있는지 물어보기
  const room = useChatRoomStore((state) => state.getRoomById(roomId));

  const {
    data: enableInvitationMember,
    isLoading,
    isError
  } = useFetchChatEnableInvitationMemberByRoomId(roomId);
  const columns = React.useMemo(
    () =>
      enableInviteColumnDef as ColumnDef<ChatMemberInvitationFlattenedSchema>[],
    []
  );
  const { data: chatRoom, success } = chatRoomSchema.safeParse(room);
  if (!success) {
    return null;
  }
  if (isLoading) return <Skeleton className='w-full h-56' />;
  if (isError) return <div>Error</div>;

  const valideatedEnableInvitationMember =
    chatMemberInvitationResponseSchema.parse(enableInvitationMember);

  // 현재 방에 있는 목록 userId
  const existingMemberIds = new Set(
    chatRoom?.members?.map((member) => member.mberId)
  );

  const flattenedData = transformToFlattenedStructure(
    valideatedEnableInvitationMember
  )
    .map((dept) => ({
      ...dept,
      members: dept.members.filter(
        (member) => !existingMemberIds.has(member.mberId)
      )
    }))
    .filter((dept) => dept.members.length > 0);

  return (
    <EnableInviteMembersContainer currentChatRoomInfo={chatRoom}>
      <EnableInviteDataTable
        data={flattenedData ?? []}
        columns={columns}
        roomId={chatRoom.roomId}
        dialogId={dialogId}
      />
    </EnableInviteMembersContainer>
  );
};
