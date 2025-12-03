import { useMutation } from '@tanstack/react-query';
import { chatServerRoomService, } from '../../service/chat-server-service';
import { NewRoomSchema } from '../../schema/new-room-schema';

export const useMutatePostAddRoomChat = () => {
  return useMutation({
    mutationFn: (data: NewRoomSchema) => chatServerRoomService.addRoomChat(data),
    onError: (error) => {
      console.log('전원환자채팅방 생성 오류 : ', error);
    },
    onSuccess: (data) => {
      console.log('add room chat success', data);
    }
  });
};
