import { useMutation } from '@tanstack/react-query';
import { chatServerRoomService } from '../../service/chat-server-service';

export const useMutatePostServerReadRoom = () => {
  return useMutation({
    mutationFn: chatServerRoomService.readRoom
  });
};
