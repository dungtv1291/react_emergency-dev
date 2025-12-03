import { useMutation } from '@tanstack/react-query';
import { chatServerTransferService } from '../../service/chat-server-service';

export const useMutatePostCreateTransferChat = () => {
  return useMutation({
    mutationFn: chatServerTransferService.createTransferChat,
    onError: (error) => {
      console.log('전원환자채팅방 생성 오류 : ', error);
    }
  });
};
