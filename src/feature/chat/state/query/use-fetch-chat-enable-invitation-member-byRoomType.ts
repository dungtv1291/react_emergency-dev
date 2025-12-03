import { useQuery } from '@tanstack/react-query';
import { chatMemberInvitationByRoomTypeQueryOption } from './options/fetch-chat-member-invitation-byRoomType-option';

export const useFetchChatEnableInvitationMemberByRoomType = (roomType: string) => {
  return useQuery({
    ...chatMemberInvitationByRoomTypeQueryOption(roomType),
    staleTime: 0,
    gcTime: 0,
    throwOnError: (err) => {
      console.log('채팅방 초대 멤버 조회 오류 err :', err);
      return true;
    },
    enabled: !!roomType
  });
};
