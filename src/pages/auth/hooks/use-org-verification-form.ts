import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';
import { useQueryClient } from '@tanstack/react-query';
import React from 'react';
import { UseFormReturn } from 'react-hook-form';
import {
  ORG_TYPE,
  SignupOrgVerificationFormSchema
} from '../schema/signup-org-verification-form-schema';
import { useFetchOrgVerificationQuery } from '../state/query/use-fetch-org-verification-query';

interface OrgVerificationFormProps {
  form: UseFormReturn<SignupOrgVerificationFormSchema>;
  code: string;
  selectedType: string;
}

export const useOrgVerificationForm = ({
  form,
  code,
  selectedType
}: OrgVerificationFormProps) => {
  const queryClient = useQueryClient();
  const orgVerificationQueryKey = createQueryKey.auth.checkJoinCode(
    code,
    selectedType
  );
  const departmentListQueryKey = (hospitalId: string | null) =>
    hospitalId
      ? createQueryKey.commCode.departmentByHospitalId(hospitalId)
      : [];

  const [enabledQuery, setEnabledQuery] = React.useState(false);
  const { data, isLoading, isError, isSuccess } = useFetchOrgVerificationQuery({
    joinCode: code,
    joinType: selectedType,
    enabled: enabledQuery
  });
  React.useEffect(() => {
    if (isError) {
      form.setError('code', {
        type: 'manual',
        message: '유효하지 않은 인증 코드입니다.'
      });
      setEnabledQuery(false);
    }
  }, [isError, form]);
  const handleFetchOrgVerification = () => {
    setEnabledQuery(true);
  };
  const handleTypeChange = (
    value: typeof ORG_TYPE.HOSPITAL.value | typeof ORG_TYPE.PRMD.value
  ) => {
    form.setValue('type', value);
    form.resetField('code');
    form.resetField('departmentId');
    setEnabledQuery(false);
    queryClient.resetQueries({ queryKey: orgVerificationQueryKey });
    if (data) {
      queryClient.resetQueries({ queryKey: departmentListQueryKey(data.id) });
    }
  };
  return {
    data,
    isLoading,
    isSuccess,
    handleFetchOrgVerification,
    handleTypeChange
  };
};
