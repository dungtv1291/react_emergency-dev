import { UseMutationOptions } from '@tanstack/react-query';
import React from 'react';
import { UseFormReturn } from 'react-hook-form';
import { AUTH_PURPOSE, AUTH_SMS_OS_TYPE } from '../const/const-auth';
import {
  SignupPhoneVerificationFormSchema,
  SignupPhoneVerificationRequestSchema
} from '../schema/signup-phone-verification-form-schema';
import { useMutatePostPhoneVerificationForm } from '../state/mutate/use-mutate-post-phone-verification-form';

interface UsePhoneVerificationFormProps {
  form: UseFormReturn<SignupPhoneVerificationFormSchema>;
  mutationOptions?: UseMutationOptions<
    string,
    Error,
    SignupPhoneVerificationRequestSchema,
    unknown
  >;
  onVerificationSuccess?: () => void;
}

export const usePhoneVerificationForm = ({
  form,
  mutationOptions,
  onVerificationSuccess
}: UsePhoneVerificationFormProps) => {
  const [smsId, setSmsId] = React.useState<string>('');
  const {
    mutate,
    isSuccess: isSendSuccess,
    isPending: isSendLoading
  } = useMutatePostPhoneVerificationForm({
    onError: (error) => {
      const errObj = JSON.parse(error.message);

      if (errObj.status === 500) {
        form.setError('phoneNumber', {
          type: 'manual',
          message: errObj.message
        });
        return;
      }
      form.setError('phoneNumber', {
        type: 'manual',
        message: errObj.message
      });
    },
    onSuccess: (data) => {
      setSmsId(data);
      form.resetField('verificationCode');
      onVerificationSuccess?.();
    },
    ...mutationOptions
  });

  const handleSendVerificationCode = async (purpose: AUTH_PURPOSE) => {
    // phoneNumber 필드만 따로 검증
    const result = await form.trigger('phoneNumber');
    if (!result) return; // 유효성 검사 실패시 중단

    const phoneNumber = form.getValues('phoneNumber');
    mutate({
      isTest: false,
      mobile: phoneNumber,
      os: AUTH_SMS_OS_TYPE.WEB,
      signature: AUTH_SMS_OS_TYPE.SIGNAUTRE,
      purpose: purpose
    });
  };

  return {
    handleSendVerificationCode,
    isSendSuccess,
    isSendLoading,
    smsId
  };
};
