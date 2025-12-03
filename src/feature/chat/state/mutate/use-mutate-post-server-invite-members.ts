import { useMutation } from '@tanstack/react-query';
import { chatServerRoomService } from '../../service/chat-server-service';

export const useMutatePostServerInviteMembers = () => {
  return useMutation({
    mutationFn: chatServerRoomService.inviteMembers
  });
};
