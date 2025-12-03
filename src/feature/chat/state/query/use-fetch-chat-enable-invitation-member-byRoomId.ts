import { useQuery } from '@tanstack/react-query';
import { chatMemberInvitationByRoomIdQueryOption } from './options/fetch-chat-member-invitation-byRoomId-option';

export const useFetchChatEnableInvitationMemberByRoomId = (roomId: string) => {
  return useQuery({
    ...chatMemberInvitationByRoomIdQueryOption(roomId),
    staleTime: 0,
    gcTime: 0,
    throwOnError: (err) => {
      console.log('채팅방 초대 멤버 조회 오류 err :', err);
      return true;
    },
    enabled: !!roomId
  });
};
