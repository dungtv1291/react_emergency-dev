import { useMutation, UseMutationOptions } from '@tanstack/react-query';
import {
  SignupPhoneVerificationCheckRequestSchema,
  SignupPhoneVerificationRequestSchema
} from '../../schema/signup-phone-verification-form-schema';
import { signupPhoneVerificationAPI } from '../../service/auth-service';

// 휴대폰 인증번호 발송
export const useMutatePostPhoneVerificationForm = (
  props?: UseMutationOptions<
    string,
    Error,
    SignupPhoneVerificationRequestSchema,
    any
  >
) => {
  return useMutation({
    mutationFn: signupPhoneVerificationAPI.request,
    ...props
  });
};

// 인증번호 확인 요청
export const useMutateCheckPhoneVerificationForm = (
  props?: UseMutationOptions<
    unknown,
    Error,
    SignupPhoneVerificationCheckRequestSchema,
    unknown
  >
) => {
  return useMutation({
    mutationFn: signupPhoneVerificationAPI.checkCode,
    ...props
  });
};
