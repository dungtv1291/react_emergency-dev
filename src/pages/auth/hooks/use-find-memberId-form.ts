import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';
import { useQueryClient } from '@tanstack/react-query';
import React from 'react';
import { UseFormReturn } from 'react-hook-form';
import { FindMemberIdFormSchema } from '../schema/find-memberId-form-schema';
import { useFetchFindMemberIdQuery } from '../state/query/use-fetch-find-memberId-query';

interface UseFindMemberIdFormProps {
  form: UseFormReturn<FindMemberIdFormSchema>;
}
export const useFindMemberIdForm = ({ form }: UseFindMemberIdFormProps) => {
  const [memberId, setMemberId] = React.useState<string>('');
  const [enableQueryOfPhoneNumber, setEnableQueryOfPhoneNumber] =
    React.useState<string>('');
  const queryClient = useQueryClient();
  const queryKey = createQueryKey.auth.findMemberId;
  const handleResetQueryOfPhoneNumber = () => {
    setEnableQueryOfPhoneNumber('');
    setMemberId('');

    form.resetField('confirmVerificationCode');
    form.resetField('confirmCodeId');
    queryClient.resetQueries({ queryKey: queryKey(enableQueryOfPhoneNumber) });
  };
  const {
    data,
    isSuccess: isSuccessFetchMemberId,
    isLoading: isLoadingFetchMemberId
  } = useFetchFindMemberIdQuery(enableQueryOfPhoneNumber);
  React.useEffect(() => {
    if (data) {
      setMemberId(data.mberId);
    }
  }, [data]);
  return {
    memberId,
    setMemberId,
    isSuccessFetchMemberId,
    isLoadingFetchMemberId,
    setEnableQueryOfPhoneNumber,
    handleResetQueryOfPhoneNumber
  };
};
