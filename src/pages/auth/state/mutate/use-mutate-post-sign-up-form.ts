import { useMutation } from '@tanstack/react-query';
import { UseFormReturn } from 'react-hook-form';
import { toast } from 'sonner';

import { useAuthStep } from '../../hooks/use-auth-step';
import {
  SignUpRequestSchema,
  signUpResponseSchema
} from '../../schema/signup-form-schema';
import { handleSignUp } from '../../service/auth-service';
interface UseSignUpProps {
  form: UseFormReturn<SignUpRequestSchema>;
}
export const useMutateCreateSignupForm = ({ form }: UseSignUpProps) => {
  const { onFallbackLoginStep } = useAuthStep();
  return useMutation({
    mutationFn: handleSignUp,
    onSuccess: (res) => {
      const result = signUpResponseSchema.safeParse(res);
      if (!result.success) {
        form.setError('root', {
          message: '회원가입 응답 처리 중 오류가 발생했습니다.'
        });
        return;
      }

      // fallback login step
      onFallbackLoginStep();
      toast.info('회원가입이 완료되었습니다.', {
        position: 'top-center',
        className: '!w-auto  left-[80px]',
      });
    },
    onError: () => {
      form.setError('root', {
        message: '회원가입 요청 중 오류가 발생했습니다.'
      });
    }
  });
};
