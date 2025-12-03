import { useQuery } from '@tanstack/react-query';
import { globalPrmdFetchOption } from './options/global-prmd-fetch-option';
import { createGlobalDepartmentByHospitalIdQueryOption } from './options/global-query-option';
import {
  globalConsciousnessQueryOption,
  globalDepartmentQueryOption,
  globalGenderQueryOption,
  globalHospitalQueryOption,
  globalLocationQueryOption,
  globalMemoQueryOption,
  globalReferQueryOption,
  globalReferrerQueryOption,
  globalSeverityQueryOption
} from './options/use-global-option';
export const useGlobalGetHospitalListQuery = () =>
  useQuery(globalHospitalQueryOption);

export const useGlobalGetDepartmentListQuery = () =>
  useQuery(globalDepartmentQueryOption);

export const useGlobalGetReferListQuery = () =>
  useQuery(globalReferQueryOption);

export const useGlobalGetMemoListQuery = () => useQuery(globalMemoQueryOption);

export const useGlobalGetReferrerListQuery = () =>
  useQuery(globalReferrerQueryOption);

export const useGlobalGetGenderListQuery = () =>
  useQuery(globalGenderQueryOption);

export const useGlobalGetConsciousnessListQuery = () =>
  useQuery(globalConsciousnessQueryOption);

export const useGlobalGetLocationListQuery = () =>
  useQuery(globalLocationQueryOption);

export const useGlobalGetSeverityListQuery = () =>
  useQuery(globalSeverityQueryOption);

// 회원가입 조직 코드 조회
export const useGlobalGetDepartmentListByHospitalIdQuery = ({
  hospitalId
}: {
  hospitalId: string | null;
}) =>
  useQuery({
    ...createGlobalDepartmentByHospitalIdQueryOption(hospitalId),
    enabled: !!hospitalId,
    staleTime: 0,
    gcTime: 0,
    refetchInterval: false,
    refetchOnMount: false,
    refetchOnReconnect: false,
    refetchOnWindowFocus: false,
    refetchIntervalInBackground: false,
    retry: false
  });

export const useGlobalPrmdFetchQuery = () => {
  return useQuery({
    ...globalPrmdFetchOption
  });
};
