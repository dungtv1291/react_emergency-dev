import { toast } from 'sonner';
import { PasswordResetFormSchema } from '../schema/password-reset-schema';
import { useMutatePutPasswordResetPassword } from '../state/mutate/use-mutate-post-password-reset-form';
import { useAuthStep } from './use-auth-step';

export const usePasswordResetFormSubmit = () => {
  const { onFallbackLoginStep } = useAuthStep();
  const { mutate: resetPassword, isPending: isResetPasswordPending } =
    useMutatePutPasswordResetPassword();

  const handleSubmitResetPassword = (data: PasswordResetFormSchema) => {
    const validatedData = {
      phoneNum: data.phoneNumber,
      password: data.password
    };
    resetPassword(validatedData, {
      onSuccess: () => {
        onFallbackLoginStep();
        toast.success('비밀번호가 재설정되었습니다.', {
          position: 'top-center'
        });
      },
      onError: () => {
        toast.error('비밀번호 재설정에 실패했습니다.');
      }
    });
  };

  return { handleSubmitResetPassword, isResetPasswordPending };
};
