import { memberApprovalStatus } from '@/domain/membership/service/member-approval-status';
import { useMutation } from '@tanstack/react-query';
// import { toast } from 'sonner';

export const useMutateModifyMemberApprovalStatus = () => {
  return useMutation({
    mutationFn: memberApprovalStatus,
    onSuccess: () => {
      console.log('회원 승인 상태 수정 성공');
    },
    onError: () => {
      console.error('회원 승인 상태 수정 실패');
    }
  });
};
