import {
  CommQueryConfig,
  GlobalStateConfigType
} from '@/global-state/types/global-comm';
import { isAdminOrDocRole } from '@/utils/fetch-guard';
import { useQueries, useQuery } from '@tanstack/react-query';
import React from 'react';
import { useGlobalAuthStore } from '../store/use-global-auth-store';
import {
  globalConsciousnessQueryOption,
  globalDepartmentQueryOption,
  globalGenderQueryOption,
  globalHospitalQueryOption,
  globalLocationQueryOption,
  globalMemoQueryOption,
  globalReferQueryOption,
  globalReferrerQueryOption,
  globalResponseTransferStatusQueryOption,
  globalSeverityQueryOption,
  globalVisitQueryOption,
  globalRequestTransferStatusQueryOption,
  globalJobHospitalQueryOption,
  globalJobPrmdQueryOption,
  globalAttachmentQueryOption
} from './options/use-global-option';

const commQueries: CommQueryConfig[] = [
  { key: 'consciousness', options: globalConsciousnessQueryOption },
  { key: 'gender', options: globalGenderQueryOption },
  { key: 'location', options: globalLocationQueryOption },
  { key: 'memo', options: globalMemoQueryOption },
  { key: 'refer', options: globalReferQueryOption },
  { key: 'referrer', options: globalReferrerQueryOption },
  { key: 'severity', options: globalSeverityQueryOption },
  { key: 'visit', options: globalVisitQueryOption },
  {
    key: 'responseTransferStatus',
    options: globalResponseTransferStatusQueryOption
  },
  {
    key: 'requestTransferStatus',
    options: globalRequestTransferStatusQueryOption
  },
  {
    key: 'jobHospital',
    options: globalJobHospitalQueryOption
  },
  {
    key: 'jobPrmd',
    options: globalJobPrmdQueryOption
  },
  {
    key: 'attachment',
    options: globalAttachmentQueryOption
  }
];

export const useGlobalGetListQuery = () => {
  const userInfo = useGlobalAuthStore((state) => state?.userInfo);

  const commResults = useQueries({
    queries: commQueries.map(({ options }) => ({
      ...options,
      queryKey: options.queryKey as string[]
    }))
  });

  const departmentResults = useQuery({
    ...globalDepartmentQueryOption,
    enabled: isAdminOrDocRole(userInfo?.authorCode)
  });
  const hospitalResults = useQuery({
    ...globalHospitalQueryOption,
    enabled: isAdminOrDocRole(userInfo?.authorCode),
    select: (data) => {
      return {
        hospitalId: data.hospitalId,
        emergencyHospitalList: data.emergencyHospitalList.filter(
          (f) => f.hospitalId !== data.hospitalId
        )
      };
    }
  });

  const globalState = React.useMemo(() => {
    return commQueries
      .reduce<GlobalStateConfigType>((acc, { key }, index) => {
        acc.set(key, {
          data: commResults[index]?.data,
          isLoading: commResults[index]?.isLoading ?? false,
          error: commResults[index]?.error,
          refetch: commResults[index]?.refetch ?? (() => {})
        });
        return acc;
      }, new Map())
      .set('department', {
        data: departmentResults.data,
        isLoading: departmentResults.isLoading,
        error: departmentResults.error,
        refetch: departmentResults.refetch
      })
      .set('hospital', {
        data: hospitalResults.data,
        isLoading: hospitalResults.isLoading,
        error: hospitalResults.error,
        refetch: hospitalResults.refetch
      });
  }, [commResults, departmentResults, hospitalResults]);
  // 통합된 loading 상태 계산
  const isLoadingGlobalState = React.useMemo(() => {
    return (
      commResults.some((result) => result.isLoading) ||
      departmentResults.isLoading ||
      hospitalResults.isLoading
    );
  }, [commResults, departmentResults.isLoading, hospitalResults.isLoading]);

  return { globalState, isLoadingGlobalState };
};
