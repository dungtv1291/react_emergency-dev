import { useMutation } from '@tanstack/react-query';
import { UseFormReturn } from 'react-hook-form';
import { toast } from 'sonner';
import { updateGlobalAuthUserInfo } from '@/global-state/store/use-global-auth-store';''
import {
  UpdateMemberFormSchema,
} from '../../schema/update-member-form-scema';
import { handleUpdateMember } from '../../service/auth-service';
interface UseUpdateMemberProps {
  form: UseFormReturn<UpdateMemberFormSchema>;
}
export const useMutateUpdateMember = ({ form }: UseUpdateMemberProps) => {
  return useMutation({
    mutationFn: handleUpdateMember,
    onSuccess: (res) => {
      console.log('res done', res); 
      if(res.resultCode === 200) {
        updateGlobalAuthUserInfo(form.getValues() as UpdateMemberFormSchema);
        toast.info(res.resultMessage ?? '회원정보가 수정되었습니다.', {
          position: 'top-center',
          className: '!w-auto  left-[80px]',
        });
      }else{
        toast.error(res.resultMessage ?? '회원정보 수정 실패', {
          position: 'top-center',
          className: '!w-auto  left-[80px]',
        });
      }
    },
    onError: () => {
      form.setError('root', {
        message: '회원정보 수정 요청 중 오류가 발생했습니다.'
      });
    }
  });
};
