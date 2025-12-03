import { SignUpRequestSchema } from '@/pages/auth/schema/signup-form-schema';
import { useFetchMemberCheckIdQuery } from '@/pages/auth/state/query/use-fetch-member-check-id-query';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';
import { useQueryClient } from '@tanstack/react-query';
import React from 'react';
import { UseFormReturn } from 'react-hook-form';

interface UseCheckMemberProps {
  form: UseFormReturn<SignUpRequestSchema>;
}
// 아이디 중복확인
export const useCheckMember = ({ form }: UseCheckMemberProps) => {
  const queryClient = useQueryClient();
  const checkMemberIdQueryKey = createQueryKey.auth.checkMemberId;
  const [memberId, setMemberId] = React.useState('');
  const { data, error, isFetching, isSuccess } =
    useFetchMemberCheckIdQuery(memberId);
  const handleCheckMemberId = async (memberId: string) => {
    const isTrigger = await form.trigger('memberID');
    if (!isTrigger) {
      const messageType = memberId.length;
      if (messageType < 6) {
        form.setError('memberID', {
          message: '아이디는 6자리 이상입니다.'
        });

        return;
      }
      form.setError('memberID', {
        message: '아이디를 입력해주세요'
      });

      return;
    }

    setMemberId(memberId);
  };

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    form.setValue('confirmMemberId', false);
    queryClient.resetQueries({
      queryKey: checkMemberIdQueryKey(value)
    });
  };
  React.useEffect(() => {
    if (!isFetching && isSuccess) {
      setMemberId('');
      // data는 boolean 타입,
      if (!data) {
        form.setValue('confirmMemberId', !data); // 중복되지않으면 false
      } else {
        form.setValue('confirmMemberId', !data); // 중복되면 true
        form.setError('memberID', {
          message: '이미 존재하는 아이디입니다.'
        });
      }
    }
  }, [data, isFetching, isSuccess, memberId]);

  React.useEffect(() => {
    if (error) {
      form.setError('memberID', {
        message: '이미 존재하는 아이디입니다.'
      });
      setMemberId('');
      form.setValue('confirmMemberId', false);
    }
  }, [error]);
  return {
    data,
    isFetching,
    handleCheckMemberId,
    handleOnChange
  };
};
