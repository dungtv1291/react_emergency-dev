import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { handleHospitalChange } from '../../service/auth-service';

export const useMutatePostHospitalChange = () => {
  return useMutation({
    mutationFn: handleHospitalChange,
    onSuccess: (res) => {
      console.log('res done', res);
    },
    onError: () => {
      toast.error('병원 변경 실패', {
        position: 'top-center',
        className: '!w-auto  left-[80px]',
      });
    }
  });
};
