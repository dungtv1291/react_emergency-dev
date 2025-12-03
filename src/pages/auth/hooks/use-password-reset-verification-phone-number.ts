import { UseMutationOptions } from '@tanstack/react-query';
import React from 'react';
import { UseFormReturn } from 'react-hook-form';
import { AUTH_PURPOSE, AUTH_SMS_OS_TYPE } from '../const/const-auth';
import {
  PasswordResetFormSchema,
  PasswordResetVerificationPhoneNumberRequestSchema
} from '../schema/password-reset-schema';
import { useMutatePostPasswordResetVerificationPhone } from '../state/mutate/use-mutate-post-password-reset-form';
interface UsePasswordResetVerificationPhoneNumberProps {
  form: UseFormReturn<PasswordResetFormSchema>;
  mutationOptions?: UseMutationOptions<
    string,
    Error,
    PasswordResetVerificationPhoneNumberRequestSchema,
    unknown
  >;
  onRequestSuccess?: () => void;
}
export const usePasswordResetVerificationPhoneNumber = ({
  form,
  mutationOptions,
  onRequestSuccess
}: UsePasswordResetVerificationPhoneNumberProps) => {
  const [verificationValue, setVerificationValue] = React.useState<string>('');
  const [smsId, setSmsId] = React.useState<string>('');
  const {
    mutate: request,
    isPending: isRequestLoading,
    isSuccess: isRequestSuccess
  } = useMutatePostPasswordResetVerificationPhone({
    onError: (error) => {
      if (error.message === '500') {
        form.setError('phoneNumber', {
          type: 'manual',
          message: '서버 오류입니다. 잠시 후 다시 시도해주세요.'
        });
        return;
      }
      form.setError('phoneNumber', {
        type: 'manual',
        message: '인증번호 발송에 실패했습니다. 다시 시도해주세요.'
      });
    },
    onSuccess: (data) => {
      onRequestSuccess?.();
      form.setValue('smsId', data.toString());
      setSmsId(data.toString());
    },
    ...mutationOptions
  });

  const handleRequest = async () => {
    const result = await form.trigger('phoneNumber');
    if (!result) return; // 유효성 검사 실패시 중단

    request({
      isTest: false,
      mobile: verificationValue,
      os: AUTH_SMS_OS_TYPE.WEB,
      signature: AUTH_SMS_OS_TYPE.SIGNAUTRE,
      purpose: AUTH_PURPOSE.RESET_PASSWORD
    });
  };

  return {
    setVerificationValue,
    handleRequest,
    isRequestLoading,
    isRequestSuccess,
    smsId,
    setSmsId
  };
};
