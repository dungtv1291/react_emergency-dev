import { useMutation } from '@tanstack/react-query';
import { updateTransferNotificationAsRead } from '../../service/transfer-supabase-service';

export const useMutatePostSupabaseTransferNotificationAsRead = () => {
  return useMutation({
    mutationFn: updateTransferNotificationAsRead,
    onError: (error) => {
      console.error('useMutatePostSupabaseTransferNotification', error);
    }
  });
};
