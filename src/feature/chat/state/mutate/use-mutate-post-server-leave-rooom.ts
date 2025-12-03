import { useMutation } from '@tanstack/react-query';
import { chatServerRoomService } from '../../service/chat-server-service';

export const useMutatePostServerLeaveRoom = () => {
  return useMutation({
    mutationFn: chatServerRoomService.leaveRoom
  });
};
