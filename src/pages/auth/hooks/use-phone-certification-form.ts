import { UseMutationOptions } from '@tanstack/react-query';
import { UseFormReturn } from 'react-hook-form';
import { AUTH_PURPOSE } from '../const/const-auth';
import {
  SignupPhoneVerificationCheckRequestSchema,
  SignupPhoneVerificationFormSchema
} from '../schema/signup-phone-verification-form-schema';
import { useMutateCheckPhoneVerificationForm } from '../state/mutate/use-mutate-post-phone-verification-form';

interface UsePhoneCertificationFormProps {
  form: UseFormReturn<SignupPhoneVerificationFormSchema>;
  smsId: string;
  mutationOptions?: UseMutationOptions<
    unknown,
    Error,
    SignupPhoneVerificationCheckRequestSchema,
    unknown
  >;
  onCodeVerifySuccess?: () => void;
}
export const usePhoneCertificationForm = ({
  form,
  smsId,
  mutationOptions,
  onCodeVerifySuccess
}: UsePhoneCertificationFormProps) => {
  const {
    mutate: checkMutate,
    isSuccess: checkIsSuccess,
    isPending: isCheckLoading
  } = useMutateCheckPhoneVerificationForm({
    onError: () => {
      form.setError('verificationCode', {
        type: 'manual',
        message: '인증번호가 일치하지 않습니다.'
      });
    },
    onSuccess: () => {
      onCodeVerifySuccess?.();
    },
    ...mutationOptions
  });

  const handleVerifyCode = async () => {
    const result = await form.trigger('verificationCode');
    if (!result) return;
    const code = form.getValues('verificationCode');
    checkMutate({
      smsId,
      certifyCode: code,
      purpose: AUTH_PURPOSE.SIGN_UP
    });
  };

  return {
    handleVerifyCode,
    checkIsSuccess,
    isCheckLoading
  };
};
