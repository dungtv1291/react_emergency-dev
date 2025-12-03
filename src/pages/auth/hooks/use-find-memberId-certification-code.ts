import React from 'react';
import { UseFormReturn } from 'react-hook-form';
import { AUTH_PURPOSE } from '../const/const-auth';
import { FindMemberIdFormSchema } from '../schema/find-memberId-form-schema';
import { useMutatePutFindMemberIdCertificationCode } from '../state/mutate/use-mutate-find-memberId-form';

interface UseFindMemberIdCertificationCodeProps {
  form: UseFormReturn<FindMemberIdFormSchema>;
  smsId: string;
  onCodeVerifySuccess?: () => void;
}

export const useFindMemberIdCertificationCode = ({
  form,
  smsId,
  onCodeVerifySuccess
}: UseFindMemberIdCertificationCodeProps) => {
  const [certifyCodeValue, setCertifyCodeValue] = React.useState<string>('');
  const {
    mutate: checkMutate,
    isSuccess: checkIsSuccess,
    isPending: isCheckLoading
  } = useMutatePutFindMemberIdCertificationCode({
    onError: () => {
      form.setValue('confirmCodeId', false);
      form.setValue('confirmVerificationCode', false);
      form.setError('verificationCode', {
        type: 'manual',
        message: '인증번호가 일치하지 않습니다.'
      });
    },
    onSuccess: () => {
      onCodeVerifySuccess?.();
    }
  });

  const handleVerifyCode = async () => {
    const result = await form.trigger('verificationCode');
    if (!result) return;
    checkMutate({
      smsId,
      certifyCode: certifyCodeValue,
      purpose: AUTH_PURPOSE.FIND_ID
    });
  };

  return {
    handleVerifyCode,
    isCheckLoading,
    checkIsSuccess,
    setCertifyCodeValue
  };
};
