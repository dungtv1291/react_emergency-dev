import { useMutation, UseMutationOptions } from '@tanstack/react-query';
import {
  PasswordResetCheckCodeRequestSchema,
  PasswordResetRequestSchema,
  PasswordResetVerificationPhoneNumberRequestSchema
} from '../../schema/password-reset-schema';
import { passwordResetAPI } from '../../service/auth-service';

export const useMutatePostPasswordResetVerificationPhone = (
  props?: UseMutationOptions<
    string,
    Error,
    PasswordResetVerificationPhoneNumberRequestSchema,
    unknown
  >
) => {
  return useMutation({
    mutationFn: passwordResetAPI.request,
    ...props
  });
};

export const useMutatePutPasswordResetCertificationCode = (
  props?: UseMutationOptions<
    string, // @todo memberId 타입추가
    Error,
    PasswordResetCheckCodeRequestSchema,
    unknown
  >
) => {
  return useMutation({
    mutationFn: passwordResetAPI.checkCode,
    ...props
  });
};

export const useMutatePutPasswordResetPassword = (
  props?: UseMutationOptions<string, Error, PasswordResetRequestSchema, unknown>
) => {
  return useMutation({
    mutationFn: passwordResetAPI.resetPassword,
    ...props
  });
};
