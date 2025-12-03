import { UseMutationOptions } from '@tanstack/react-query';
import React from 'react';
import { UseFormReturn } from 'react-hook-form';
import { AUTH_PURPOSE, AUTH_SMS_OS_TYPE } from '../const/const-auth';
import {
  FindMemberIdFormSchema,
  FindMemberIdVerificationPhoneNumberRequestSchema
} from '../schema/find-memberId-form-schema';
import { useMutatePostFindMemberIdPhoneVerification } from '../state/mutate/use-mutate-find-memberId-form';

interface UseFindMemberIdPhoneVerificationProps {
  form: UseFormReturn<FindMemberIdFormSchema>;
  mutationOptions?: UseMutationOptions<
    string,
    Error,
    FindMemberIdVerificationPhoneNumberRequestSchema,
    unknown
  >;
  onRequestSuccess?: () => void;
}
export const useFindMemberIdPhoneVerification = ({
  form,
  mutationOptions,
  onRequestSuccess
}: UseFindMemberIdPhoneVerificationProps) => {
  const [verificationValue, setVerificationValue] = React.useState<string>('');
  const [smsId, setSmsId] = React.useState<string>('');
  const {
    mutate: request,
    isPending: isRequestLoading,
    isSuccess: isRequestSuccess
  } = useMutatePostFindMemberIdPhoneVerification({
    onError: (error) => {
      form.setValue('confirmVerificationCode', false);
      form.setValue('confirmCodeId', false);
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
      purpose: AUTH_PURPOSE.FIND_ID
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
