import React from 'react';
import { UseFormReturn } from 'react-hook-form';
import { AUTH_PURPOSE } from '../const/const-auth';
import { PasswordResetFormSchema } from '../schema/password-reset-schema';
import { useMutatePutPasswordResetCertificationCode } from '../state/mutate/use-mutate-post-password-reset-form';

interface UsePasswordResetCertificationCodeProps {
  form: UseFormReturn<PasswordResetFormSchema>;
  onCodeVerifySuccess?: () => void;
  smsId: string;
}

export const usePasswordResetCertificationCode = ({
  form,
  onCodeVerifySuccess,
  smsId
}: UsePasswordResetCertificationCodeProps) => {
  const [certifyCodeValue, setCertifyCodeValue] = React.useState<string>('');
  const {
    mutate: checkMutate,
    isSuccess: checkIsSuccess,
    isPending: isCheckLoading
  } = useMutatePutPasswordResetCertificationCode({
    onError: () => {
      form.setError('verificationCode', {
        type: 'manual',
        message: '인증번호가 일치하지 않습니다.'
      });
    },
    onSuccess: () => {
      //@todo memberId 타입추가
      // form.setValue('memberId', data);
      onCodeVerifySuccess?.();
    }
  });
  const handleVerifyCode = async () => {
    const result = await form.trigger('verificationCode');
    const smsIdResult = await form.trigger('smsId');

    if (!result) {
      form.setError('verificationCode', {
        type: 'manual',
        message: '인증번호가 일치하지 않습니다.'
      });
      return;
    }
    if (!smsIdResult) {
      form.setError('smsId', {
        type: 'manual',
        message: '문자인증을 해주세요'
      });
      return;
    }
    checkMutate({
      smsId: smsId,
      certifyCode: certifyCodeValue,
      purpose: AUTH_PURPOSE.RESET_PASSWORD
    });
  };

  return {
    handleVerifyCode,
    checkIsSuccess,
    isCheckLoading,
    setCertifyCodeValue
  };
};
