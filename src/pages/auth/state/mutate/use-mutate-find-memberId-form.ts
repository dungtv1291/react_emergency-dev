import { useMutation, UseMutationOptions } from '@tanstack/react-query';
import {
  FindMemberIdCheckCodeRequestSchema,
  FindMemberIdVerificationPhoneNumberRequestSchema
} from '../../schema/find-memberId-form-schema';
import { findMemberIdAPI } from '../../service/auth-service';

export const useMutatePostFindMemberIdPhoneVerification = (
  props?: UseMutationOptions<
    string,
    Error,
    FindMemberIdVerificationPhoneNumberRequestSchema
  >
) => {
  return useMutation({
    mutationFn: findMemberIdAPI.requestPhoneVerification,
    ...props
  });
};

export const useMutatePutFindMemberIdCertificationCode = (
  props?: UseMutationOptions<string, Error, FindMemberIdCheckCodeRequestSchema>
) => {
  return useMutation({
    mutationFn: findMemberIdAPI.checkCode,
    ...props
  });
};
